---
title: "Cómo abrir una ventana PopUp en ActionScript 3"
author: eldervaz
date: 2009-06-26
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 42546
originalUrl: https://www.cristalab.com/tutoriales/como-abrir-una-ventana-popup-en-actionscript-3-c75023l/
---

Muchos de nosotros, aveces, nos vemos obligados de abrir un popup desde [Flash](https://www.cristalab.com/flash/) y para eso utilizamos [ExternalInterface](https://www.cristalab.com/tips/como-comunicar-flash-y-javascript-en-actionscript-3-c50326l/) que ya vimos en un [tutorial](https://www.cristalab.com/tutoriales/) aquí en [Cristalab](https://www.cristalab.com). Sin embargo, para algunas personas no familiarizadas con el código, se les hace un mundo cuando comparan esa forma con el clásico método **getURL** de ActionScript 2.0. De hecho [zguillez](https://www.cristalab.com/usuario/2703-zguillez) hizo un [tip en AS2](https://www.cristalab.com/tips/clase-para-abrir-popups-en-flash-c28907l/).  
  
Para eso hice una pequeña clase que nos ayudará a resolver este dilema utilizando navigateToURL, pero déjenme insistir en utilizar [ExternalInterface](https://www.cristalab.com/tips/como-comunicar-flash-y-javascript-en-actionscript-3-c50326l/).  
  
Para eso creo mis variables por default, donde declaro la url a abrir, el ancho y alto, el título de la ventana, si será resize y en que ventana abrirá  
  

**Código :**

```
private var _url:String = "http://www.cristalab.com";
private var _width:Number= 400;
private var _height:Number= 300;
private var _title:String = "title";
private var _resize:String = "yes";
private var _window:String = "_blank";
```

  
  
Ahora crearé un método que llamará a un URLRequest, donde definiremos el javascript que abrirá el popup  
  

**Código :**

```
public function openWindow(newUrl:String = null):void{
   if(newUrl)
      this.url = newUrl;
   var _urlRequest:URLRequest=new URLRequest();
   _urlRequest.url="javascript:window.open('"+url+"','"+title+"','width="+width+",height="+height+", resizable="+resize+"');newWindow.focus(); void(0);";
   navigateToURL(_urlRequest,_window);
}
```

  
  
Aquí el código completo de la clase:  
  

**Código :**

```
package com.cristalab.utils
{
   import flash.net.URLRequest;
   import flash.net.navigateToURL;
   
   public class PopUp
   {
      
      private var _url:String = "http://www.cristalab.com";
      private var _width:Number= 400;
      private var _height:Number= 300;
      private var _title:String = "title";
      private var _resize:String = "yes";
      private var _window:String = "_blank";
      
      public function PopUp()
      {
      }
      
      public function openWindow(newUrl:String = null):void{
         if(newUrl)
            this.url = newUrl;
         var _urlRequest:URLRequest=new URLRequest();
         _urlRequest.url="javascript:window.open('"+url+"','"+title+"','width="+width+",height="+height+", resizable="+resize+"');newWindow.focus(); void(0);";
         navigateToURL(_urlRequest,_window);
      }


      public function set url(val:String):void
      {
         _url = val;
      }

      public function get url():String
      {
         return _url;
      }

      public function set width(val:Number):void
      {
         _width = val;
      }

      public function get width():Number
      {
         return _width;
      }

      public function set height(val:Number):void
      {
         _height = val;
      }

      public function get height():Number
      {
         return _height;
      }

      public function set title(val:String):void
      {
         _title = val;
      }

      public function get title():String
      {
         return _title;
      }

      public function set resize(val:String):void
      {
         _resize = val;
      }

      public function get resize():String
      {
         return _resize;
      }

      public function set window(val:String):void
      {
         _window = val;
      }

      public function get window():String
      {
         return _window;
      }
   }
}
```

  
  
Para utilizar esta clase, hice un ejemplo en un FLA simple:  
  

**Código :**

```
import com.cristalab.utils.PopUp;

var t:PopUp = new PopUp();


btn1.addEventListener(MouseEvent.CLICK, popUpNormal);
btn2.addEventListener(MouseEvent.CLICK, popUpEditado);

function popUpNormal(e:MouseEvent):void {
   var ir:String;
   ir="http://www.cristalab.com/tutoriales/";
   t.openWindow(ir);
}

function popUpEditado(e:MouseEvent):void {
   t.url="http://www.google.com";
   t.title="Estamos en Google";
   t.width=640;
   t.height=480;
   t.resize="yes";
   t.window="_self";
   t.openWindow();
}
```

  
  
El método popUpNormal, abre un popup con los valores por default de la clase.  
  
El método popUpEditado, permite editar los parámetros a tu gusto ![^^](/foros/images/smiles/icon_miau.gif)  
  
Espero les sirva.