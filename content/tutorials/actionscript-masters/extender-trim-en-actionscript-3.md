---
title: "Extender trim() en Actionscript 3"
author: master_of_puppetz
date: 2010-01-08
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 14685
originalUrl: https://www.cristalab.com/tutoriales/extender-trim-en-actionscript-3-c83055l/
---

Bien, en este tip mostraré como podemos hacer funcionar el [trim()](http://livedocs.adobe.com/flex/3/langref/mx/utils/StringUtil.html) de AS3 como el [trim()](http://php.net/manual/en/function.trim.php) de [PHP](https://www.cristalab.com/tags/php/), la diferencia entre estos dos métodos, es que con el de PHP no solo podemos eliminar espacios en blanco la inicio y final de la cadena, sino que podemos definir caracteres que también sean eliminados.  
  
La implementación de este trim() para AS3 fué tomada en base a la clase [StringUtils](http://www.gskinner.com/blog/archives/2007/04/free_extension.html) del blog [gskinner](http://www.gskinner.com/).  
  
el método original es el siguiente:  

**Código :**

```
public static function trim(p_string:String):String {
   if (p_string == null) { return ''; }
   return p_string.replace(/^\s+|\s+$/g, '');
}
```

  
aquí la magia esta en la línea del _return_, donde le indica al método que regrese lo que reemplace de la cadena según la expresión regular que esta definiendo, lo que hace que elimine los espacios es el caracter _\\s_ por lo que este caracter es el que tenemos que sustituir en nuestro nuevo método, además de que tenemos que agregar otro parámetro para definir cual será el caracter a reemplazar, ya modificado el método nos quedaría algo así:  

**Código :**

```
public static function trimChar(p_string:String, p_char:String = ' '):String
{
   if (!p_string)
   {
      return '';
   }
   var regexp:RegExp = new RegExp("^" + p_char + "+|" + p_char + "+$", "g");
   return p_string.replace(regexp, '');
}
```

  
suponiendo que el método se agregue a una clase llamada _StringUtils_, la utilización de esta clase sería:  

**Código :**

```
var foo:String = "   lDaniel Daniel   ";
trace(StringUtils.trimChar(foo)); //lDaniel Daniel
trace(StringUtils.trimChar(StringUtils.trimChar(foo), "l")); //Daniel Danie
```

  
este método es para eliminar de ambos lados de la cadena, si solo se quisiera eliminar de un solo lado, se reemplaza el valor de la variable regexp según sea necesario o bien, se crean dos métodos nuevos cada uno con cada definición de la variable:  

**Código :**

```
//para hacer un trim de lado izquierdo
var regexp:RegExp = new RegExp("^" + p_char + "+", "g");
//para hacer un trim de lado derecho
var regexp:RegExp = new RegExp(p_char + "+$", "g");
```

  
  
Espero que les sirva, Saludos! ![;)](/foros/images/smiles/icon_wink.gif)