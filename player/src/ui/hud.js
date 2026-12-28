/**
 * HUD & Provenance Inspector controller for Zippieland WebXR Player.
 */

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export class MuseumHUD {
  constructor(callbacks) {
    this.cb = callbacks;
    this.elTitle = document.getElementById('exhibit-title');
    this.elBadge = document.getElementById('edition-badge');
    this.elSubtitle = document.getElementById('exhibit-subtitle');
    this.elEditionControls = document.getElementById('edition-controls');
    this.elViewControls = document.getElementById('viewpoint-controls');
    this.elActionControls = document.getElementById('exhibit-action-controls');
    this.elArchControls = document.getElementById('archaeology-controls');
    this.elBtnXray = document.getElementById('btn-xray');
    this.elBtnCrt = document.getElementById('btn-crt');
    this.elCrtOverlay = document.getElementById('crt-overlay');
    this.elXrayPill = document.getElementById('xray-pill');
    this.elBtnHub = document.getElementById('btn-hub');
    this.elBtnOrig = document.getElementById('btn-original');
    this.elBtnEnh = document.getElementById('btn-enhanced');
    this.elBtnSplit = document.getElementById('btn-split');
    this.elSplitSlider = document.getElementById('split-slider');
    this.elSplitBar = document.getElementById('split-lens-bar');
    this.elBtnAudio = document.getElementById('btn-audio');
    this.elBtnVr = document.getElementById('btn-vr');
    this.elInspector = document.getElementById('inspector-drawer');
    this.elInspContent = document.getElementById('inspector-content');
    this.elToast = document.getElementById('toast-banner');
    this.elKbdHud = document.getElementById('kbd-hud');
    this.elKbdNote = document.getElementById('kbd-note-label');
    this.elKbdPitch = document.getElementById('kbd-pitch-label');
    this.elKbdCanvas = document.getElementById('kbd-waveform');

    this._toastTimer = null;

    this.elBtnHub.addEventListener('click', () => this.cb.onReturnHub());
    this.elBtnOrig.addEventListener('click', () => this.cb.onSetEdition('original'));
    this.elBtnEnh.addEventListener('click', () => this.cb.onSetEdition('enhanced'));
    this.elBtnSplit.addEventListener('click', () => this.cb.onToggleSplit());
    this.elSplitSlider.addEventListener('input', (e) => this.cb.onSetSplitRatio(parseFloat(e.target.value)));
    this.elBtnAudio.addEventListener('click', () => this.cb.onToggleAudio());
    this.elBtnVr.addEventListener('click', () => this.cb.onToggleVR());
    this.elBtnXray.addEventListener('click', () => this.cb.onToggleXRay());
    this.elBtnCrt.addEventListener('click', () => this.cb.onToggleCRT());

    document.getElementById('btn-inspector').addEventListener('click', () => {
      this.elInspector.classList.toggle('hidden');
      this.cb.onInspectorToggle?.(!this.elInspector.classList.contains('hidden'));
    });
    document.getElementById('btn-close-inspector').addEventListener('click', () => {
      this.elInspector.classList.add('hidden');
      this.cb.onInspectorToggle?.(false);
    });
  }

  setHubMode(actionButtons = []) {
    this.elTitle.textContent = 'Festival Hub';
    this.elBadge.className = 'badge badge-hub';
    this.elBadge.textContent = 'HUB · Cyberdelic Projection Booth (NEW)';
    this.elSubtitle.textContent = 'Click any glowing portal to enter a recovered 1990s world · Drag to orbit · WASD to walk';
    this.elBtnHub.classList.add('active');
    this.elEditionControls.classList.add('hidden');
    this.elViewControls.classList.add('hidden');
    this.elArchControls.classList.add('hidden');
    this.elXrayPill.classList.add('hidden');
    this.elSplitBar.classList.add('hidden');
    this.elKbdHud.classList.add('hidden');

    this.elActionControls.innerHTML = '';
    if (actionButtons.length > 0) {
      this.elActionControls.classList.remove('hidden');
      for (const act of actionButtons) {
        const b = document.createElement('button');
        b.className = 'dock-btn';
        b.id = act.id || '';
        b.textContent = act.label;
        b.addEventListener('click', act.onClick);
        this.elActionControls.appendChild(b);
      }
    } else {
      this.elActionControls.classList.add('hidden');
    }
  }

  setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
    const safeTitle = manifest?.title || manifest?.exhibitId || 'Exhibit';
    const safeCreator = manifest?.creator || 'Archival';
    const safeEra = manifest?.era || '1990s';
    const safeFormat = typeof manifest?.format === 'string' ? manifest.format.toUpperCase() : 'ARCHIVE';
    this.elTitle.textContent = safeTitle;
    this.elSubtitle.textContent = `${safeCreator} · ${safeEra} · ${safeFormat}`;
    this.elBtnHub.classList.remove('active');
    if (manifest.badgeOverride) {
      this.elBadge.className = 'badge badge-hub';
      this.elBadge.textContent = manifest.badgeOverride;
      this.elEditionControls.classList.add('hidden');
      this.elSplitBar.classList.add('hidden');
    } else {
      this.elEditionControls.classList.remove('hidden');
      this.updateEditionUI(edition, splitActive, splitRatio);
    }
    this.elArchControls.classList.remove('hidden');

    // Viewpoint buttons
    this.elViewControls.innerHTML = '';
    if (viewpoints && viewpoints.length > 0) {
      this.elViewControls.classList.remove('hidden');
      viewpoints.forEach((vp, i) => {
        const b = document.createElement('button');
        b.className = 'dock-btn' + (i === 0 ? ' active' : '');
        b.textContent = vp.label;
        b.dataset.vpIndex = String(i);
        b.addEventListener('click', () => {
          this.setActiveViewpointButton(i);
          this.cb.onSelectViewpoint(i);
        });
        this.elViewControls.appendChild(b);
      });
    } else {
      this.elViewControls.classList.add('hidden');
    }

    // Exhibit-specific actions
    this.elActionControls.innerHTML = '';
    if (actionButtons.length > 0) {
      this.elActionControls.classList.remove('hidden');
      for (const act of actionButtons) {
        const b = document.createElement('button');
        b.className = 'dock-btn';
        b.id = act.id || '';
        b.textContent = act.label;
        b.addEventListener('click', act.onClick);
        this.elActionControls.appendChild(b);
      }
    } else {
      this.elActionControls.classList.add('hidden');
    }

    if (manifest.exhibitId === 'keyboard') {
      this.elKbdHud.classList.remove('hidden');
    } else {
      this.elKbdHud.classList.add('hidden');
    }
  }

  setActiveViewpointButton(index) {
    this.elViewControls.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.vpIndex) === index);
    });
  }

  updateEditionUI(edition, splitActive, splitRatio = 0.5) {
    this.elBtnOrig.classList.toggle('active', !splitActive && edition === 'original');
    this.elBtnEnh.classList.toggle('active', !splitActive && edition === 'enhanced');
    this.elBtnSplit.classList.toggle('active', splitActive);
    this.elSplitSlider.classList.toggle('hidden', !splitActive);
    this.elSplitSlider.value = String(splitRatio);
    this.elSplitBar.classList.toggle('hidden', !splitActive);
    this.elSplitBar.style.left = `${(splitRatio * 100).toFixed(2)}%`;

    if (splitActive) {
      this.elBadge.className = 'badge badge-split';
      this.elBadge.textContent = 'SPLIT LENS · Original | Enhanced-Lite (Same Source Geometry)';
    } else if (edition === 'original') {
      this.elBadge.className = 'badge badge-original';
      this.elBadge.textContent = 'ORIGINAL · 1990s Source-Faithful Geometry & Palette';
    } else {
      this.elBadge.className = 'badge badge-enhanced';
      this.elBadge.textContent = 'ENHANCED-LITE · Procedural PBR / Lighting / Shader Preview (Same Source Geometry)';
    }
  }

  updateAudioButton(enabled) {
    this.elBtnAudio.textContent = enabled ? 'Audio On' : 'Audio Off';
    this.elBtnAudio.classList.toggle('active', enabled);
  }

  updateArchaeologyUI(xrayActive, crtActive, telemetryHtml = '') {
    this.elBtnXray.classList.toggle('active', xrayActive);
    this.elBtnCrt.classList.toggle('active', crtActive);
    this.elCrtOverlay.classList.toggle('hidden', !crtActive);
    if (xrayActive && telemetryHtml) {
      this.elXrayPill.innerHTML = telemetryHtml;
      this.elXrayPill.classList.remove('hidden');
    } else {
      this.elXrayPill.classList.add('hidden');
    }
  }

  showToast(text, durationMs = 2600) {
    this.elToast.textContent = text;
    this.elToast.classList.remove('hidden');
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.elToast.classList.add('hidden');
    }, durationMs);
  }

  hideToast() {
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
    this.elToast?.classList.add('hidden');
  }

  drawKeyboardWaveform(samples, activeKey) {
    const ctx = this.elKbdCanvas.getContext('2d');
    const w = this.elKbdCanvas.width;
    const h = this.elKbdCanvas.height;
    ctx.clearRect(0, 0, w, h);

    // Center line
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    ctx.strokeStyle = activeKey ? '#ffcf56' : '#2cf0ff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    if (samples && samples.length > 0) {
      const step = Math.max(1, Math.floor(samples.length / w));
      for (let x = 0; x < w; x++) {
        const s = samples[Math.min(samples.length - 1, x * step)] || 0;
        const y = h / 2 - s * (h * 0.46);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    } else {
      // Fallback visual preview before audio decode
      for (let x = 0; x < w; x++) {
        const t = x / w;
        const env = Math.exp(-t * 3.0);
        const pitch = activeKey?.pitch || 1.0;
        const y = h / 2 - Math.sin(t * Math.PI * 24 * pitch) * env * (h * 0.42);
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    if (activeKey) {
      this.elKbdNote.textContent = `Active: ${activeKey.id} · ratio ${activeKey.pitch.toFixed(3)}×`;
      this.elKbdPitch.textContent = `tone1.wav · ${activeKey.pitch.toFixed(3)}× (${Math.round(6000 * activeKey.pitch)} Hz sr)`;
    } else {
      this.elKbdNote.textContent = 'Click & release any key, or press A–K';
      this.elKbdPitch.textContent = 'tone1.wav · 6 kHz mono · 9,562 frames';
    }
  }

  renderInspector(manifest, credits, telemetryLines = []) {
    const claimsHtml = (manifest?.provenanceClaims || [])
      .map(
        (c) =>
          `<div class="claim-item"><span class="claim-tag tag-${escapeHtml(c.tag)}">${escapeHtml(c.tag)}</span>${escapeHtml(c.claim)}</div>`
      )
      .join('');

    const statsHtml = Object.entries(manifest?.stats || {})
      .map(
        ([k, v]) =>
          `<span class="insp-k">${escapeHtml(k)}</span><span class="insp-v">${escapeHtml(v)}</span>`
      )
      .join('');

    const telHtml = telemetryLines
      .map(
        ([k, v]) =>
          `<span class="insp-k">${escapeHtml(k)}</span><span class="insp-v">${escapeHtml(v)}</span>`
      )
      .join('');

    const noticesHtml = (credits?.notices || [])
      .slice(0, 3)
      .map((n) => `<div class="notice-box">${escapeHtml(n.path)}\n${escapeHtml(n.text.slice(0, 400))}</div>`)
      .join('');

    this.elInspContent.innerHTML = `
      <div class="insp-section">
        <h3>Live Simulation Telemetry</h3>
        <div class="insp-kv">${telHtml || '<span class="insp-k">mode</span><span class="insp-v">hub</span>'}</div>
      </div>
      <div class="insp-section">
        <h3>Claim-Level Provenance</h3>
        ${claimsHtml || '<div class="claim-item"><span class="claim-tag tag-NEW">NEW</span>Zippieland Hub projection booth & credits monuments.</div>'}
      </div>
      <div class="insp-section">
        <h3>Package Stats</h3>
        <div class="insp-kv">${statsHtml || '<span class="insp-k">status</span><span class="insp-v">catalog loaded</span>'}</div>
      </div>
      <div class="insp-section">
        <h3>License &amp; Notices</h3>
        <div style="font-size:11px;color:#c8d9ee;margin-bottom:6px;">
          ${escapeHtml(credits?.ledgerEntry?.license_summary || 'See credits/ASSET_LEDGER.csv')}
        </div>
        ${noticesHtml}
      </div>
    `;
  }
}
