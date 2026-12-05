---
title: "Acceder a los itemRenderer de un componente lista en Flex"
author: Zguillez
date: 2009-03-22
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 19152
originalUrl: https://www.cristalab.com/tutoriales/acceder-a-los-itemrenderer-de-un-componente-lista-en-flex-c70477l/
---

Este es un [tip](https://www.cristalab.com/tip) sencillo pero que me dió algún que otro dolor de cabeza al querer aplicar unos efectos sobre los componentes utilizados como **itemRenderes** dentro de un componente tipo lista en [Flex](https://www.cristalab.com/tips/tags/flex). Se trata de cómo poder acceder a estos componentes para manipular su contenido a través de [Actionscript](https://www.cristalab.com/tips/tags/actionscript_3).  
  
Para acceder al componente del itemRenderer en concreto utilizaremos **indexToItemRenderer**, pasándole como parámetro el index del ítem que queremos obtener.  
  
El detalle importante que debemos tener en cuenta es que no podemos referenciar un objeto que no sea visible dentro de la zona del scroll, ya que hasta entonces devolvería valor _null_. Para ello deveremos realizar la comprobación con **isItemVisible**, y ejecutar las acciones solo sobre los componentes visibles.  
  

**Código :**

```
var total:uint = tileList.dataProvider.length;
for (var i:uint = 0; i < total; i++)
{
   if (tileList.isItemVisible(tileList.dataProvider[i]) == true)
   {
      var item:Object = tileList.indexToItemRenderer(i);
      // resto de implementación sobre los componentes
   }
}
```