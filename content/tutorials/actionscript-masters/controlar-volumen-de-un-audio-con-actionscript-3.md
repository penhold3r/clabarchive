---
title: "Controlar volumen de un audio con Actionscript 3"
author: Hernán
date: 2008-11-18
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 28383
originalUrl: https://www.cristalab.com/tutoriales/controlar-volumen-de-un-audio-con-actionscript-3-c64435l/
---

Este es un [tip](https://www.cristalab.com/tips/) fácil de como controlar el volumen dentro de un objeto Sound usando [Actionscript 3](https://www.cristalab.com/tags/actionscript_3/) y el SoundTransform.  
  

**Código :**

```
package {
   import flash.display.Sprite;
   import flash.net.URLRequest;
   import flash.media.Sound;
   import flash.media.SoundTransform;
   import flash.media.SoundLoaderContext;
   import flash.media.SoundChannel;
   //--------------------------
   public class Sonido extends Sprite {
      private var soundObject:Sound;
      private var channel:SoundChannel;
      private var url:URLRequest;
      private var buffer:SoundLoaderContext;
      private var init:Number;
      private var loop:Number;
      //----------------------
      public function Sonido(Value_URL:String, Value_Buffer:Number, Value_Init:Number, Value_Loop:Number) {
         url = new URLRequest(Value_URL);
         buffer = new SoundLoaderContext(Value_Buffer*1000);
         soundObject = new Sound(url, buffer);
         channel = soundObject.play(Value_Init, Value_Loop);
      }
      public function setVolume(vol:Number) {
         var transform:SoundTransform = channel.soundTransform;
         transform.volume = vol ;
         channel.soundTransform = transform;
      }
   }
}
```

  
  
Básicamente cuando damos play, usamos Channel para asignarle un identificador y luego creamos la función setVolume() asignando al Channel el objeto Sound Transform, para controlar en este caso el Volumen.  
  
Espero le sirva a alguien.