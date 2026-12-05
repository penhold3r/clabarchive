---
title: "Obtener información de la dirección URL desde Actionscript 3"
author: alfathenus
date: 2009-05-27
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 17609
originalUrl: https://www.cristalab.com/tutoriales/obtener-informacion-de-la-direccion-url-desde-actionscript-3-c73674l/
---

En este [Tip](https://www.cristalab.com/tips/) les dejo una clase que encontré el otro día perdida por el disco rígido (y que justo andaba necesitando algo igual). Se trata de una clase que se encarga de proveer a [Flex](https://www.cristalab.com/tips/tags/flex) datos provenientes de la URL de la aplicación, o sea, la url, el path relativo, el puerto, etc.  
  

**Código :**

```
package com.alfathenus.core.utils
{
   import flash.external.ExternalInterface;

   import mx.core.Application;
   import mx.collections.ArrayCollection;
   import mx.controls.Alert;
   /**
    * 
    * Clase que maneja el window del browser de la aplicacion
    * 
    */
   public class HTTPUtil
   {
      //--------------------------------------------------------------------------
      // Constructor
      //--------------------------------------------------------------------------
      /**
       * 
       * Construcgor
       * 
       */
      public function HTTPUtil()
      {
      }
      /**
       * 
       * Me devuelve la url de la página
       * 
       */
      public static function getUrl():String
      {
         return ExternalInterface.call( "window.location.href.toString" );
      }
      /**
       * 
       * Me devuelve el host de la pag
       * 
       * @example: http://www.flexpasta.com/?x=1&y=2 => me devuelve => www.flexpasta.com
       * 
       */ 
      public static function getHostName():String
      {
         return ExternalInterface.call( "window.location.hostname.toString" );
      }
      /**
       * 
       * Me devuelve el protocolo (http:, https:, etc)
       * 
       */
      public static function getProtocol():String
      {
         return ExternalInterface.call( "window.location.protocol.toString" );
      } 
      /**
       * 
       * Me devuelve el puerto de la aplicaicon
       * 
       */ 
      public static function getPort():String
      {
         return ExternalInterface.call( "window.location.port.toString" );
      }
      /**
       * 
       * Me devuelve el path relativo a la aplicacion
       * 
       * @example http://www.ejemplo.com/test?x=1&y=2 => devuelve => /test
       */ 
      public static function getContext():String
      {
         return ExternalInterface.call( "window.location.pathname.toString" );
      }
      /**
       * 
       * Me devuelve el valor de un parámetro del QueryString
       * 
       */ 
      public static function getParameterValue(key:String):String
      { 
         var value:String;
         var uparam:String = ExternalInterface.call( "window.location.search.toString" );
          
         if(uparam == null)
         {
            return null;
         }
         var paramArray:ArrayCollection = new ArrayCollection( uparam.split( '&' ) );
         for(var x:int = 0; x < paramArray.length ; x++)
         {
            var p:String = paramArray.getItemAt( x ) as String;
            if(p.indexOf( key + '=' ) > -1)
            {
               value = (p.replace( (key + '=') , '' )).replace( '?' , '' );
               x = paramArray.length;
            }
         }
          
         return value;
      }
   }
}
```

  
  
Se aceptan como siempre sugerencias para su mejora.  
  
Saludos!