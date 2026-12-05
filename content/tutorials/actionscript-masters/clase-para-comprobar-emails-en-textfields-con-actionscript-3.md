---
title: "Clase para comprobar emails en TextFields con ActionScript 3"
author: penHolder
date: 2009-02-05
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 16109
originalUrl: https://www.cristalab.com/tutoriales/clase-para-comprobar-emails-en-textfields-con-actionscript-3-c68237l/
---

Esta es una pequeña clase para agilizar un poco la tarea de comprobar campos de texto cuando por ejemplo hacemos un formulario de contacto.  
  
Lo primero que haremos sera una función para el campo donde se ingresara el correo que recibirá justamente el contenido de ese campo, para ello usaremos el método String.split() con lo que recorreremos la cadena para buscar en este caso el signo arroba (@) y un punto (.), lo que guardaremos en dos variables independientes que nos devolverán un valor de tipo Boolean:  

**Código :**

```
public function mail(m:String):Boolean
{
  var dot:Boolean = m.split(".").length == 1;
  var arroba:Boolean = m.split("@").length == 1;
  //
  return dot == arroba != false;
}
```

  
Luego crearemos una función para verificar el máximo de caracteres que devolverá un valor Boolean también:  

**Código :**

```
public function maxLength(chain:String,n:int):Boolean
{
  return (chain.length == n);
}
```

  
La clase completa quedaria asi:  

**Código :**

```
package
{
   public class ParseField
   {
      //----------------------------------------------------
      public function ParseField():void {}
      //----------------------------------------------------
      public function mail(m:String):Boolean
      {
         var dot:Boolean = m.split(".").length == 1;
         var arroba:Boolean = m.split("@").length == 1;
         //
         return dot == arroba != false;
      }
      //----------------------------------------------------
      public function maxLength(chain:String,n:int):Boolean
      {
         return (chain.length == n);
      }
      //----------------------------------------------------
   }// class
}// pck
```