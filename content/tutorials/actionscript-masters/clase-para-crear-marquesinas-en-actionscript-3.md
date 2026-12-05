---
title: "Clase para crear marquesinas en Actionscript 3"
author: Rafeo
date: 2008-01-24
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 38056
originalUrl: https://www.cristalab.com/tutoriales/clase-para-crear-marquesinas-en-actionscript-3-c51512l/
---

Con esta clase puedes crear marquesinas básicas de texto. Lo esencial fue el uso de timers y tweens. Sólo le puedes cambiar el texto, el tamaño de la fuente, el ancho y alto de la máscara y el color del texto (no, hasta ahorita no le agregué el color de fondo), sé que se puede mejorar mucho aún.  
  
Aquí la clase :  
  

**Código :**

```
package{
   import flash.display.MovieClip;
   import flash.text.TextField;
   import flash.text.TextFormat;
   import flash.text.TextFieldType;
   import flash.text.TextFieldAutoSize;
   
   import flash.utils.Timer;
   import flash.events.TimerEvent;
   import fl.motion.easing.Exponential;
   import fl.motion.easing.Sine;   
   import fl.transitions.Tween;   
   import fl.transitions.TweenEvent;   
   
   public class marquesina extends MovieClip{

    private var _marquesina:MovieClip;
    private var _cajaTexto:TextField;
    private var _texto:String;
    private var _mascara:MovieClip;
    private var _cajaTextoAncho:Number;
    private var _cajaTextoAlto:Number;
    private var _formatoTexto:TextFormat;
    private var _tamano:Number;
    private var _color:uint;
    private var _timer1:Timer;
    private var _timer2:Timer;
    private var _tweenTextoX:Tween;
    
         
    public function get marquesinaText(){
       return _cajaTexto.text;
    }
    
    public function set marquesinaText(cadena:String){
      _texto=cadena;
      _cajaTexto.text=unescape(_texto);
        formatearTexto();      
   
    }
    
    //------------------ Constructor----------------------  
    public function marquesina(cadena:String,tamano:Number,a:Number,l:Number,color:uint){
          // inicialización
         _marquesina=this;
          _texto=cadena;
         _tamano=tamano;
          _cajaTextoAncho=a; 
         _cajaTextoAlto=l;
         _color=color;
         
         _cajaTexto=new TextField();
         
         _marquesina.addChild(_cajaTexto);         
            
             formatearTexto();

         _mascara=new MovieClip();
            _mascara.graphics.beginFill(0x000000,0);
         _mascara.graphics.drawRect(0,0,_cajaTextoAncho,_cajaTextoAlto);
         _marquesina.addChild(_mascara);         
         
         _cajaTexto.mask=_mascara;         
         
            _timer1=new Timer(5000);
            _timer2=new Timer(25);

            if (_cajaTexto.width>_mascara.width){
          //  timers para animación del texto
            _timer1.addEventListener(TimerEvent.TIMER,onTimer1);
            _timer2.addEventListener(TimerEvent.TIMER,onTimer2);
            
          }
         
         _tweenTextoX=new Tween(_cajaTexto,"x",Exponential.easeOut,_mascara.x+_mascara.width,0,4,true);
         _tweenTextoX.addEventListener(TweenEvent.MOTION_FINISH,onTweenFin);
       
    }
    //----------------------------------------------------
    
      //------------------Timers y tweens  para la animación del texto
      private function onTimer1(e:TimerEvent):void{
         _timer1.stop();
           _timer2.start(); 
      }

      private function onTimer2(e:TimerEvent):void{
         var avance:Number=1;
         if (_cajaTexto.x+_cajaTexto.width>=0){
            _cajaTexto.x-=avance;
         }
         else{
            _timer2.stop();
               _tweenTextoX.start();
         }         
      }
      
      private function onTweenFin(e:TweenEvent):void{
          _timer1.start();
      }
      //----------------------------------------------------       
      
      private function formatearTexto():void{
         _formatoTexto=new TextFormat();
         _formatoTexto.font="Verdana";
         _formatoTexto.size=_tamano;
         _cajaTexto.text=_texto;
         _cajaTexto.setTextFormat(_formatoTexto);         
            _cajaTexto.wordWrap=true;
         _cajaTexto.textColor=_color;
         _cajaTexto.autoSize=TextFieldAutoSize.LEFT;
         _cajaTexto.width=_texto.length*_tamano;
         _cajaTexto.selectable=false;
      }
   }
}
```

  
  
Y su forma de uso es bastante sencilla:  
  

**Código :**

```
import marquesina;
//marquesina (texto,tamañoTexto,anchoMáscara,altoMáscara,colorTextHex)
var miMarquesina=new marquesina("Probando Marquesina aaaaaaaaaaaaaaaa eeeeeeeeee iiiii ooooo uuuuuuu el burro sabe más que tú...lero lero",12,280,15,0x00FF00);
addChild(miMarquesina);
```

  
  
Muy recomendable para players de audio o video ![;)](/foros/images/smiles/icon_wink.gif) (así es como lo estoy usando en mis proyectos).  
  
Ejemplo: