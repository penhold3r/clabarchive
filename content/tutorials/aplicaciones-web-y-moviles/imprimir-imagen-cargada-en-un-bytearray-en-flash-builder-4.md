---
title: "Imprimir imagen cargada en un ByteArray en Flash Builder 4"
author: JuAn-Q
date: 2010-08-25
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 16595
originalUrl: https://www.cristalab.com/tutoriales/imprimir-imagen-cargada-en-un-bytearray-en-flash-builder-4-c90493l/
---

La función toma un bytearray que se esta mostrando en un modulo image de [Flash Builder](https://www.cristalab.com/tags/flash-builder/) 4 (antes Flex Builder) y lo envía a la cola de impresión.  
  
Es sencillo pero se que a muchos nos servirá de apoyo.  
  

**Código :**

```
public function doPrint():void {
   var printJob:FlexPrintJob = new FlexPrintJob();
    // variable creada para cargar las opciones de impresiòn
    var options:PrintJobOptions = new PrintJobOptions();
    // variable creada para cargar las opciones de impresiòn
    printJob.printAsBitmap = true;
    // Como es una imagen, habilitamos esta opciòn
    printJob.start()
    try {
        printJob.addObject(imageView, "matchwidth");
        // agregamos a la cola, el modulo donde esta la imagen que queremos imprimir, y un string
        //que especifica el tamaño que deseamos para la impresiòn.
    }
    catch(e:Error) {
        trace ("Error al enviar Impresion: " + e);
        //si se genera un error al enviar al impresion
    }

    try {
        printJob.send();
        //envia la cola de impresiòn a impresiòn.
    }
    catch (e:Error) {
        trace ("Error al Imprimir: " + e);
        // si se genera un error al imprimir el archivo.
    }  
}
```

  
  
Espero que les sirva de ayuda.