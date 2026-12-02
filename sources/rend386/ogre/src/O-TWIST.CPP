#include <math.h>
#include <stdio.h>

#include "ogreobj.hpp"
#include "o-twist.hpp"


OgreTwist::OgreTwist(char *fname) : OgreObject()
{
    FILE *fp;
    float band_height, threshold;
    int bands_tall, bands_around;
    float *data, *xoffsets, *zoffsets;
    char tempstr[256];
    float temp_radius, temp_angle;
    int i,j,k,vnum,pnum,diff;

    fp = fopen(fname, "rt");

    if (fp != NULL) {
        get_next_line(tempstr, 256, fp);
        sscanf(tempstr,"%f %d %d %f", &band_height, &bands_tall,
                                      &bands_around, &threshold);

        data     = new float[bands_tall];
        xoffsets = new float[bands_tall];
        zoffsets = new float[bands_tall];

        for (i=0; i < bands_tall; i++) {
            get_next_line(tempstr, 256, fp);
            sscanf(tempstr, "%f %f %f", &data[i], &xoffsets[i], &zoffsets[i]);
        }

        num_verts =  (bands_around *  bands_tall);
        num_polys = ((bands_around * (bands_tall - 1)) + 2);

        verts = new Vertex[num_verts];

        for (i=0; i < bands_tall; i++) {
            temp_radius = data[i];

            for (j=0; j < bands_around; j++) {
                temp_angle = ((M_PI * 2 * j) + M_PI) / bands_around;

                vnum = (i * bands_around) + j;

                verts[vnum].x =  (sin(temp_angle) * temp_radius) + xoffsets[i];
                verts[vnum].y = ((((bands_tall-1) - (i * 2)) * band_height) / 2);
                verts[vnum].z = (-cos(temp_angle) * temp_radius) + zoffsets[i];
            }
        }


        /* Start Polygon Reduction Mod */

        // Mask out for now...
        threshold = -1;
        if (threshold >= 0) {
            for (i=1; i < (bands_tall-1); i++) {
                diff = fabs((data[i] - data[i-1]) -
                            (data[i+1] - data[i]));

                if (diff <= threshold) {
                    for (j = i; j < (bands_tall - 1); j++) {
                        for (k=0; k < bands_around; k++) {
                            pnum = (j * bands_around) + k;

                            verts[pnum].x = verts[pnum+bands_around].x;
                            verts[pnum].y = verts[pnum+bands_around].y;
                            verts[pnum].z = verts[pnum+bands_around].z;
                        }

                        data[j] = data[j+1];
                    }
                    i--;
                    bands_tall--;
                }
            }

            num_verts =  (bands_around *  bands_tall);
            num_polys = ((bands_around * (bands_tall - 1)) + 2);
        }

        /* End   Polygon Reduction Mod */


        polys = new Poly[num_polys];

        pnum = 0;
        for (i=0; i < (bands_tall - 1); i++) {
            for (j=0; j < bands_around; j++) {
                polys[pnum].num_points  = 4;
                polys[pnum].color.red   = 128;
                polys[pnum].color.green = 128;
                polys[pnum].color.blue  = 128;
                polys[pnum].points      = new int[4];
                pnum++;
            }
        }

        for (i=0; i < 2; i++) {
            pnum = (bands_around * (bands_tall - 1)) + i;

            polys[pnum].num_points  = bands_around;
            polys[pnum].color.red   = 128;
            polys[pnum].color.green = 128;
            polys[pnum].color.blue  = 128;
            polys[pnum].points      = new int[bands_around];
        }

        pnum = 0;
        for (i=0; i < (bands_tall - 1); i++) {
            for (j=0; j < bands_around; j++) {
                polys[pnum].points[0] =
                    (((i+1) * bands_around) + ((j+1) % bands_around));
                polys[pnum].points[1] =
                    ((i * bands_around) + ((j+1) % bands_around));
                polys[pnum].points[2] =
                    ((i * bands_around) + j);
                polys[pnum].points[3] =
                    (((i+1) * bands_around) + j);
                pnum++;
            }
        }

        for (i=0; i < bands_around; i++) {
            polys[(bands_around * (bands_tall-1))].points[i] = i;
        }

        for (i=0; i < bands_around; i++) {
            polys[(bands_around * (bands_tall-1))+1].points[i] =
                (bands_around * (bands_tall)) - 1 - i;
        }

        delete data;
        delete xoffsets;
        delete zoffsets;

        // Calculate polygon normal vectors
        calc_normals();
        calc_bsphere();
    }
}


OgreTwist::~OgreTwist(void)
{
    // Do Nothing
}

