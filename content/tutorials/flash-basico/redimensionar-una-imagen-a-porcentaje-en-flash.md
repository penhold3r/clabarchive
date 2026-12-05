---
title: "Redimensionar una imagen a porcentaje en Flash"
author: Cep
date: 2006-07-07
category: flash-basico
categoryName: "Flash Básico"
views: 42138
originalUrl: https://www.cristalab.com/tutoriales/redimensionar-una-imagen-a-porcentaje-en-flash-c25655l/
---

Siempre ha sido un problema redimensionar una imagen con Actionscript y que se vea bien, pues les presento la solución más facil:  
  
     
  
**[Aquí les dejo el .Fla (Formato de Flash ![8)](/foros/images/smiles/icon_cool.gif)](http://cep.la/X/resizeImg.fla)**   
  
Una sencilla función que puede ser usada en cualquier proyecto y cuyos parametros son el movieclip donde cargamos (O tenemos) nuestra imagen y el tamaño porcentual que le queremos asignar.  
  
Encuentra un ejemplo completo de su uso con codigo en el .FLA que pueden descargar arriba.  
  

**Código :**

```
function resizeImg(img:MovieClip, size:Number) {
   if (img._width<img._height) {
      var w:Number = img._width;
      img._width = size;
      img._height = size*img._height/w;
   } else {
      var h:Number = img._height;
      img._height = size;
      img._width = size*img._width/h;
   }
}
```