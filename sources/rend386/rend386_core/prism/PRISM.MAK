# Makefile for Chris Hand's PRISM program

CC 	= bcc
LINK	= tlink
TLIB	= tlib

CCROOT	= c:\borlandc
INCLUDE = $(CCROOT)\include
LIBS	= $(CCROOT)\lib
DEFINES	= -DCPHGLOVE
FLAGS 	= -P-c -wall $(DEFINES) -I$(INCLUDE) -L$(LIBS) -1 -G -ml -c
LFLAGS	= /3 /c -L$(LIBS)
LIBFLAGS = /C

all: prism.exe col20.plg lintel.plg podium.plg

prism.exe: prism.mak prism.obj
	$(CC) -L$(LIBS) -ml prism.obj

prism.obj: prism.c
	$(CC) $(FLAGS) prism.c

	
archive: prism.exe col20.plg lintel.plg podium.plg portico.fig
	pkzip -a prism.zip *.c *.mak read.me *.plg *.fig *.exe


# Intended for use with the REND386 package by Bernie Roehl and Dave Stampe.
# For details, send email to broehl@sunee.uwaterloo.ca
# or dstampe@sunee.uwaterloo.ca


