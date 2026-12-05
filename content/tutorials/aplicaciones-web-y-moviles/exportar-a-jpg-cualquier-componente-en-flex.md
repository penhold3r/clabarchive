---
title: "Exportar a JPG cualquier componente en Flex"
author: Dano
date: 2010-01-03
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 12923
originalUrl: https://www.cristalab.com/tutoriales/exportar-a-jpg-cualquier-componente-en-flex-c82892l/
---

La forma más fácil para exportar a _\*jpg_ en [**Flex**](https://www.cristalab.com/tags/flex/) (realmente [AS3](https://www.cristalab.com/tags/as3/) + FP9.1.x), es bastante sencilla y no requiere de tecnología del lado del servidor. Para hacerlo, solo son necesarias un par de líneas.  
  
La clave está en utilizar la clase [ImageSnapshot](http://help.adobe.com/en_US/FlashPlatform/beta/reference/actionscript/3/mx/graphics/ImageSnapshot.html?filter_flex=4).

**Código :**

```
public function downloadSnapshot(source:IBitmapDrawable, fileName:String = "Flex_Snapshot.jpg"):void
{
   var imageBMP:ImageSnapshot = ImageSnapshot.captureImage(source)
   var file:FileReference = new FileReference();
   file.save(imageBMP.data,fileName)
}
```

  
  

1.  La forma de utilizar la función, por ejemplo al exportar un datagrid:
    
    **Código :**
    
    ```
    downloadSnapshot(tuDataGrid,'Mi_Datagrid.jpg');
    ```
    
      
    
2.  O al exportar un chart:
    
    **Código :**
    
    ```
    downloadSnapshot(tuChart,'Mi_Chart.jpg');
    ```
    

  
  
Mas fácil, imposible. ![:cool:](/foros/images/smiles/icon_cool.gif)