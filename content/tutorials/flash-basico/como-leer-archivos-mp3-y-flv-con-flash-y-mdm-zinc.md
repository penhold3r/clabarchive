---
title: "Cómo leer archivos MP3 y FLV con Flash y MDM Zinc"
author: CarlosRuminott
date: 2007-12-03
category: flash-basico
categoryName: "Flash Básico"
views: 26115
originalUrl: https://www.cristalab.com/tutoriales/como-leer-archivos-mp3-y-flv-con-flash-y-mdm-zinc-c49459l/
---

Este es un sencillo [tip](https://www.cristalab.com/tips) sobre como leer archivos MP3 y FLV del disco duro, con Flash y la ayuda de [MDM Zinc](http://www.multidmedia.com/software/zinc/).  
  
Para esto necesitaremos:  

  
*   Un botón instanciado como **btn\_abrir**  
    
*   Arrastrar al escenario el componente FLVPlayback e instanciarlo como **FLVPlayer**

  
  
Luego en el primer fotograma escriban el siguiente código:  

**Código :**

```
var sonido = new Sound();// declaramos la variable sonido como nuevo objeto Sound
//
//acontinuación creamos la función que abre la ventana emergente de Windows
btn_abrir.onPress = function() {
mdm.Dialogs.BrowseFile.filterList = "MP3|*.mp3|Flash Video File|*.flv";// se crea un filtro de archivos
mdm.Dialogs.BrowseFile.title = "Por favor seleccione un archivo para empezar";// titulo de la ventana
var Path = mdm.Dialogs.BrowseFile.show();// esto hace que se abra la ventana emergente, Path guarda la ruta del archivo
   if (Path != "false") {
      sonido.loadSound(Path, true);// aquí se lee el sonido
      _root.FLVPlayer.play(Path);// aquí le asignamos la ruta del FLV al FLVPayback y le damos play
   }
};
```

  
  

*   Denle **Ctrl + Enter**

  
  
Obviamente no funciona nada por que falta compilarlo en Zinc, abrimos MDM Zinc y el la parte de **input file** seleccionamos nuestro swf, y le damos clic al botón **build** para compilarlo y listo. Dejo en sus manos hacer los controles de volumen y demás.  
Espero que le sirva a alguien. ![^^](/foros/images/smiles/icon_miau.gif)