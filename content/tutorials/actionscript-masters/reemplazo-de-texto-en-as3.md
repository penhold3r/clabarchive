---
title: "Reemplazo de texto en AS3"
author: HernanRivas
date: 2009-08-12
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 11152
originalUrl: https://www.cristalab.com/tutoriales/reemplazo-de-texto-en-as3-c77336l/
---

Si tenemos un xml de [localización](https://en.wikipedia.org/wiki/Language_localization), lo más probable es que en algún momento nos topemos con algo como esto: _Carlos, un amigo de Hernan se comió una pizza._  
  
Si quisiéramos localizar esto en XML podríamos tener algo así como un nodo con la frase", un amigo de " y otro con " se comió una pizza.".  
  
Pero localizar justamente indica varios idiomas, y es ahí donde esta el problema. _Hernan's friend, Carlos, ate a pizza._ Quedaria como: _Carlos, the friend of Hernan ate a pizza_ y eso es hablar en _spanglish_.  
  
¿La solución? Incluir alguna manera de indicarle a quien se encargue de la localización que reemplace ciertos keywords por valores predefinidos.  
  
Entonces, tendríamos algo como _"{friendName}, un amigo de {userName} se comio una pizza."_ o _"{userName}'s friend, {friendName}, ate a pizza."_  
  
¿Y cómo reemplazamos las palabras? La manera mas elegante es usar [expresiones regulares](https://en.wikipedia.org/wiki/Regular_expression). En este caso una muy simple: \\{(\\S+)\\} (Para los que no saben usar expresiones regulares o no las manejan demasiado, pueden ver lo que hace en [esta herramienta](http://gskinner.com/RegExr/)).  
  
El codigo final queda asi:  
  

**Código :**

```
var s:String;

s = "{userName}'s friend, {friendName}, ate a pizza."

s.replace(/\{(\S+)\}/g, findInDic);

private function findInDic (...args):String
{
   var dic:Dictionary;
   dic = new Dictionary();
   dic['userName'] = 'Hernan';
   dic['userName'] = 'Carlos';

   return dic[args[1]]; // Usar args[1], args[0] devuelve el string completo, con las llaves.
}
```

  
  
Un caso simple del uso que se le puede dar a la función replace. En el sistema de localización en el que estoy trabajando el sistema es un poco mas complicado, porque aunque elegantes, las expresiones regulares son lentas y usando indexOf, el código demora menos de la mitad del tiempo. En ciertas aplicaciones o en textos muy largos esto puede ser esencial.