---
title: "Clase para convertir grados Celsius, Fahrenheit y Kelvin"
author: unknown
date: 2007-09-01
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 421189
originalUrl: https://www.cristalab.com/tutoriales/clase-para-convertir-grados-celsius-fahrenheit-y-kelvin-c44962l/
---

Siguiendo con [las](https://www.cristalab.com/tips/44481/clase-para-convertir-hexadecimal-a-ascii-en-actionscript-3) [conversiones](https://www.cristalab.com/tips/44558/clase-para-crear-una-calculadora-de-bytes-en-actionscript-3), en este [tip](https://www.cristalab.com/tips) les mostraré una Clase de [ActionScript 3](https://www.cristalab.com/tips/tags/actionscript_3) para convertir temperaturas, los grados usados son [Celsius](https://es.wikipedia.org/wiki/Grado_Celsius), [Fahrenheit](https://es.wikipedia.org/wiki/Grado_Fahrenheit) y [Kelvin](https://es.wikipedia.org/wiki/Grado_Kelvin).  
  
**Nota:** Para los grados Kelvin se ha utilizado 273 como constante ante Celsius, no 273.15.  
  
Esta es la clase:  

**Código :**

```
package Classes
{
   public class Degree
   {
      public function celsiusToFahrenheit(input:String):String
      {
         return new String(new int(input) * 1.8 + 32);
      }
   
      public function fahrenheitToCelsius(input:String):String
      {
         return new String((new int(input) - 32) / 1.8);
      }
   
   public function kelvinToCelsius(input:String):String
      {
         return new String(new int(input) - 273);
      }
   
   public function celsiusToKelvin(input:String):String
      {
         return new String(new int(input) + 273);
      }
   }
}
```

  
  

### **Ejemplo:**

  

     
  
_El Input es el de abajo y se presiona Enter para calcular, se usa el botón con la flecha para cambiar los grados de entrada._