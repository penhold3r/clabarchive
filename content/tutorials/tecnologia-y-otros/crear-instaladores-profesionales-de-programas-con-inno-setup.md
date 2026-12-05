---
title: "Crear instaladores profesionales de programas con Inno Setup"
author: eveevans
date: 2007-01-09
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 76826
originalUrl: https://www.cristalab.com/tutoriales/crear-instaladores-profesionales-de-programas-con-inno-setup-c33354l/
---

Hace poco hice una aplicación en Flash como .exe. Necesitaba que iniciara cuando se inicia el Sistema Operativo, y buscando (como loco por ahi) encontré esta fantastica aplicacion que nos permite hacer instaladores Profesionales (y es gratis )  
  
Se llama [Inno Setup](http://www.jrsoftware.org/isinfo.php) y no solo hace simples instaladores. Me permitió hacer que mi aplicación en Flash se ejecutara cuando inicia el sistema operativo. Esto lo hace modificando el registro en la instalacion, todo automaticamente.  
  
Una característica que cabe mencionar es que, a diferencia de los programas que hacen instaladores (los malos), creas los instaladores desde un script. La pagina de Inno contiene ayuda detallada para ello  
  
El code que use para mi programa, por ejemplo, fue:  

**Código :**

```
; -- Example1.iss --
; Demonstrates copying 3 files and creating an icon.

; SEE THE DOCUMENTATION FOR DETAILS ON CREATING .ISS SCRIPT FILES!

[Setup]
AppName=agenda
AppVerName=agenda 1.5
DefaultDirName={pf}\flasheves
DefaultGroupName=flasheves
UninstallDisplayIcon={app}\MyProg.exe
Compression=lzma
SolidCompression=yes
OutputDir=userdocs:Inno Setup Examples Output

[Files]
Source: "agenda.exe"; DestDir: "{app}"
Source: "evedb.mdb"; DestDir: "{app}"
Source: "Readme.txt"; DestDir: "{app}"; Flags: isreadme

[Icons]
Name: "{group}\agenda"; Filename: "{app}\agenda.exe"

[Registry]
Root: HKLM; Subkey: "SOFTWARE\Microsoft\Windows\CurrentVersion\Run"; ValueType: string; ValueName: "flasheves_agenda"; ValueData: """{app}\agenda.exe"""; Flags: uninsdeletevalue
```