---
title: "Asignar una clase ActionScript 3 a un itemRenderer en Flex"
author: Zguillez
date: 2009-03-04
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 16356
originalUrl: https://www.cristalab.com/tutoriales/asignar-una-clase-actionscript-3-a-un-itemrenderer-en-flex-c69657l/
---

En este [Tip](https://www.cristalab.com/tips/) voy a explicar un sistema para poder controlar la funcionalidad de un componente usado como itemRenderer en cualquier componente de tipo lista desde una clase de [ActionScript 3](https://www.cristalab.com/tips/tags/actionscript_3).  
  
Supongamos que en nuestra aplicación [Flex](https://www.cristalab.com/tips/tags/flex) tenemos un compomente TileList al que le hemos asignado otro componente como itemRenderer:  
  

**Código :**

```
<mx:TileList id="myTileList">   
   <mx:itemRenderer>
      <mx:Component>               
         <mx:myItemRenderer/>
      </mx:Component>
   </mx:itemRenderer>
</mx:TileList>
```

  
  
Este itemRenderer será otro archivo [MXML](https://www.cristalab.com/tips/tags/mxml) al que queremos asignarle una clase AS3 para poder manejarlo, para ello le añadiremos un tag _<mx:Script>_ y definiremos la clase:  
  

**Código :**

```
<mx:Script>
   <![CDATA[
      import com.proyecto.MyItemRendererClass;
      private var _this:MyItemRendererClass = new MyItemRendererClass(this);
   ]]>
</mx:Script>
```

  
  
El único detalle a tener en cuenta es que la clase reciba correctamente el contenido del objeto "**data**" del dataProvider. Eso se lo tenemos que pasar una vez el itemRenderer esté creado, de manera que en el evento _creationComplete_ del componente haremos un _setter_ a la clase:  
  

**Código :**

```
<mx:Canvas xmlns:mx="http://www.adobe.com/2006/mxml"creationComplete="_this.data = data">
```

  
  
Con lo que la clase para controlar el itemRenderer comenzaría siendo así:  
  

**Código :**

```
package com.proyecto
{
   public class MyItemRendererClass
   {
      private var _main:Object;
      private var _data:Object;
      //------------------------------------------------------------------------
      public function MyItemRendererClass(m:Object)
      {
         _main = m;
      }   
      public function set data(d:Object):void 
      {
         _data = d;
         init();
      }
       //------------------------------------------------------------------------
      public function init():void
      {
         /* etc.. */
      }
       //------------------------------------------------------------------------
   }
}
```