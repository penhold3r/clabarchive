---
title: "Cómo crear un Visor de Fuentes del sistema en Actionscript 3"
author: unknown
date: 2007-11-01
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 21835
originalUrl: https://www.cristalab.com/tutoriales/como-crear-un-visor-de-fuentes-del-sistema-en-actionscript-3-c47937l/
---

Varias veces he tenido problemas al visualizar fuentes, al trabajar en Windows XP el visor de fuentes apestaba, y en las aplicaciones, mostrar la vista previa era lento, aún teniendo pocas fuentes y mucha Ram.  
  
En este [Tip](https://www.cristalab.com/tips/) les mostraré como crear un Visor de Fuentes en [Actionscript 3](https://www.cristalab.com/tips/tags/Actionscript_3).  
  
Lo primero que haremos será crear un **Documento nuevo** y guardarlo.  
  
Posteriormente creamos nuestra interface a la cual añadiremos un **Componente List**, que se encargará de mostrar los nombres de las fuentes y servirá como **Listener** para cambiar la fuente de la vista previa, le damos como nombre de instancia **fontList**.  
  
Despues añadimos un **TextField Dinamico** y lo nombramos **sampleText**.  
  
Abrimos el **Panel de Acciones** y escribimos el siguiente código:  

**Código :**

```
import fl.data.DataProvider;
```

  
La clase **DataProvider** se encarga de añadir datos a Componentes de tipo lista como un ComboBox, un Datagrid, List, etc.  

**Código :**

```
var fonts:Array = Font.enumerateFonts(true).sortOn("fontName");

var fontsArray:Array = new Array();
```

  
Creamos un **Array** que enlista los **Objetos Fuente** y otro que se encargará más adelante de nombrar esos objetos.  

**Código :**

```
for (var i:int = 0; i < fonts.length; i++)
{
   fontsArray.push(new String(fonts[i].fontName));
}
```

  
Este código añade cada Objeto Fuente al Array de uno por uno, colocandole su nombre correspondiente.  

**Código :**

```
fontList.dataProvider = new DataProvider(fontsArray);

fontList.addEventListener(Event.CHANGE, setFont);
```

  
Se le asignan los datos al componente **List** y se añade un **Listener** que llamará a la función que actualizará la fuente de la vista previa.  

**Código :**

```
function setFont(event:Event):void
{
   var format:TextFormat = new TextFormat();
   
   format.font = new String(fontList.selectedItem.data);
   sampleText.setTextFormat(format);
}
```

  
Esta es la función que actualizara la vista previa, para eso se crea un **Objeto TextFormat** y se añade el item seleccionado a la propiedad **font**.  
  
Con este corto y sencillo código obtenemos algo como esto:  
  

   

  
  
Para apreciar mejor las fuentes puedes ver el SWF en pantalla completa [aquí](https://www.cristalab.com/images/tips/actionscript_3/FontViewer/FontViewer.swf).