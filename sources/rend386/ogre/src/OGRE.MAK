.AUTODEPEND

#		*Translator Definitions*
CC = bcc +OGRE.CFG
TASM = TASM
TLIB = tlib
TLINK = tlink
LIBPATH = C:\BORLANDC\LIB
INCLUDEPATH = C:\BORLANDC\INCLUDE


#		*Implicit Rules*
.c.obj:
  $(CC) -c {$< }

.cpp.obj:
  $(CC) -c {$< }

#		*List Macros*


EXE_dependencies =  \
 main.obj \
 garand.obj \
 oscript.obj \
 ogreobj.obj \
 o-bicone.obj \
 o-block.obj \
 o-checkr.obj \
 o-cylndr.obj \
 o-dome.obj \
 o-fuzzy.obj \
 o-gear.obj \
 o-maze.obj \
 o-panel.obj \
 o-poly.obj \
 o-post.obj \
 o-pyramd.obj \
 o-rect.obj \
 o-revolv.obj \
 o-soccer.obj \
 o-sphere.obj \
 o-torus.obj \
 o-triang.obj \
 o-twist.obj \
 o-wedge.obj

#		*Explicit Rules*
ogre.exe: ogre.cfg $(EXE_dependencies)
  $(TLINK) /v/x/c/P-/L$(LIBPATH) @&&|
c0l.obj+
main.obj+
garand.obj+
oscript.obj+
ogreobj.obj+
o-bicone.obj+
o-block.obj+
o-checkr.obj+
o-cylndr.obj+
o-dome.obj+
o-fuzzy.obj+
o-gear.obj+
o-maze.obj+
o-panel.obj+
o-poly.obj+
o-post.obj+
o-pyramd.obj+
o-rect.obj+
o-revolv.obj+
o-soccer.obj+
o-sphere.obj+
o-torus.obj+
o-triang.obj+
o-twist.obj+
o-wedge.obj
ogre
		# no map file
emu.lib+
mathl.lib+
cl.lib
|


#		*Individual File Dependencies*
main.obj: ogre.cfg main.cpp 

garand.obj: ogre.cfg garand.cpp 

oscript.obj: ogre.cfg oscript.cpp 

ogreobj.obj: ogre.cfg ogreobj.cpp 

o-bicone.obj: ogre.cfg  o-bicone.cpp

o-block.obj: ogre.cfg o-block.cpp 

o-checkr.obj: ogre.cfg o-checkr.cpp 

o-cylndr.obj: ogre.cfg o-cylndr.cpp 

o-dome.obj: ogre.cfg o-dome.cpp

o-fuzzy.obj: ogre.cfg o-fuzzy.cpp 

o-gear.obj: ogre.cfg o-gear.cpp

o-maze.obj: ogre.cfg o-maze.cpp 

o-panel.obj: ogre.cfg o-panel.cpp

o-poly.obj: ogre.cfg o-poly.cpp

o-post.obj: ogre.cfg o-post.cpp 

o-pyramd.obj: ogre.cfg o-pyramd.cpp 

o-rect.obj: ogre.cfg o-rect.cpp

o-revolv.obj: ogre.cfg o-revolv.cpp 

o-soccer.obj: ogre.cfg o-soccer.cpp 

o-sphere.obj: ogre.cfg o-sphere.cpp 

o-torus.obj: ogre.cfg o-torus.cpp 

o-triang.obj: ogre.cfg o-triang.cpp

o-twist.obj: ogre.cfg o-twist.cpp 

o-wedge.obj: ogre.cfg o-wedge.cpp 

#		*Compiler Configuration File*
ogre.cfg: ogre.mak
  copy &&|
-ml
-v
-ff-
-vi-
-wpro
-weas
-wpre
-I$(INCLUDEPATH)
-L$(LIBPATH)
| ogre.cfg

