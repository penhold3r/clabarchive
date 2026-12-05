---
title: "Clase para crear una Calculadora de Bytes en ActionScript 3"
author: unknown
date: 2007-08-24
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 32303
originalUrl: https://www.cristalab.com/tutoriales/clase-para-crear-una-calculadora-de-bytes-en-actionscript-3-c44558l/
---

Bien, en este [tip](https://www.cristalab.com/tips/) crearemos una clase que convierte [Kilobytes](https://es.wikipedia.org/wiki/Kilobyte) a [Bits](https://es.wikipedia.org/wiki/Bit), [Bytes](https://es.wikipedia.org/wiki/Byte), [Megabytes](https://es.wikipedia.org/wiki/MegaByte), [Gigabytes](https://es.wikipedia.org/wiki/Gigabyte) y [Terabytes](https://es.wikipedia.org/wiki/Terabyte).  
  
La clase es ésta:  

**Código :**

```
package Classes
{
   public class ByteConverter
   {
      private var bit:Number = 8192;
      private var byte:Number = 1024;
      private var kbyte:Number = 1;
      private var mbyte:Number = 0.0009765625;
      private var gbyte:Number = 0.00000953674316;
      private var tbyte:Number = 0.00000000931322575;
      
      public function toBits(input:String):String
      {
         return new String(new Number(input) * bit);
      }
      
      public function toBytes(input:String):String
      {
         return new String(new Number(input) * byte);
      }
      
      public function toKBytes(input:String):String
      {
         return new String(new Number(input) * kbyte);
      }
      
      public function toMBytes(input:String):String
      {
         return new String(new Number(input) * mbyte);
      }
      
      public function toGBytes(input:String):String
      {
         return new String(new Number(input) * gbyte);
      }
      
      public function toTBytes(input:String):String
      {
         return new String(new Number(input) * tbyte);
      }
   }
}
```

  
  
Creo que no necesita una explicación linea a linea ya que solo se multiplica el valor de cada elemento por el numero introducido como parametro, el cual lo he puesto como String porque esta clase a sido asignada a campos de texto, es por eso que también regresa un String.  
  
Aqui el ejemplo: