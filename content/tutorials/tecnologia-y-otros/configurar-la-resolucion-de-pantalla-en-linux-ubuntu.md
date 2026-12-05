---
title: "Configurar la resolucion de pantalla en Linux Ubuntu"
author: Soundwave
date: 2007-08-17
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 348086
originalUrl: https://www.cristalab.com/tutoriales/configurar-la-resolucion-de-pantalla-en-linux-ubuntu-c44212l/
---

Bien, hoy me gané un nuevo usuario para [Ubuntu](https://www.cristalab.com/tips/tags/linux) ![:D](/foros/images/smiles/icon_sunrise.gif) le instalé y actualicé todo perfectamente, todo funcionaba muy bien: impresora, internet, red cableada y wifi, escritura en partición NTFS, mensajería etc... Solo un detalle, la pantalla solo se veía en resolución igual o menor a 1024x768.  
  
Después de husmear por [Google](https://www.google.com), vi que la solución es muy fácil, se debe modificar el archivo **xorg.conf**, abriendo consola y escribiendo:  
  

**Código :**

```
sudo gedit /etc/X11/xorg.conf
```

  
  
Se abrirá **gedit** y deberemos ubicar esta parte del archivo:  
  

**Código :**

```
Section "Screen"
   Identifier   "Default Screen"
   Device      "ATI Technologies Inc RV350 [Mobility Radeon 9600 M10]"
   Monitor      "Monitor genérico"
   DefaultDepth   24
   SubSection "Display"
      Depth      1
      Modes      "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      4
      Modes      "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      8
      Modes      "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      15
      Modes      "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      16
      Modes      "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      24
      Modes      "1024x768" "800x600" "640x480"
   EndSubSection
EndSection
```

  
  
Si nos fijamos todos los modos están con la resolución solo hasta 1024x768... entonces solo nos queda agregar la resolución que acepte la tarjeta gráfica (para este caso 1280x800)... quedando así:  
  

**Código :**

```
Section "Screen"
   Identifier   "Default Screen"
   Device      "ATI Technologies Inc RV350 [Mobility Radeon 9600 M10]"
   Monitor      "Monitor genérico"
   DefaultDepth   24
   SubSection "Display"
      Depth      1
      Modes      "1280x800" "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      4
      Modes      "1280x800" "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      8
      Modes      "1280x800" "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      15
      Modes      "1280x800" "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      16
      Modes      "1280x800" "1024x768" "800x600" "640x480"
   EndSubSection
   SubSection "Display"
      Depth      24
      Modes      "1280x800" "1024x768" "800x600" "640x480"
   EndSubSection
EndSection
```

  
  
Guardamos el archivo...  
  
Ahora asegurarnos de no tener abierto algo importante, porque se deben reiniciar las X tecleando **Ctrl+Alt+BACKSPACE**.  
  
Reiniciado ya el servidor gráfico, se puede utilizar la resolución esperada.  
  
Ojalá les sirva...  
  
Saludos.