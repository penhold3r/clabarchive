---
title: "Solución a problema con ñ y acentos en PHP"
author: MmO
date: 2011-10-15
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 146866
originalUrl: https://www.cristalab.com/tutoriales/solucion-a-problema-con-n-y-acentos-en-php-c101391l/
---

Bien, un problema muy común que se le puede presentar a todos en [PHP](https://www.cristalab.com/tags/php/) es que al momento de llamar datos procesados algún tipo de limpiador de String (anti-injecciones de código), nos genera un cambio en la estructura del texto en un formato diferente al de UTF-8 que requerimos para que todos los símbolos de los lenguajes derivados del latín sean reconocidos.  
  

## El problema

  
Ayer (14/Octubre/11) en twitter un conocido que tiene un negocio de venta de hosting y dominios estaba codeando en [PHP](https://www.cristalab.com/tags/php/) pero **sus salidas al explorador no reconocían las ñ, ni los acentos**.  
  
Aún después de colocar un _echo_ al inicio con " _<meta chartset="utf-8" />_" y verificar que su [base de datos](https://www.cristalab.com/tags/bases_de_datos/) también tuviera la misma configuración, seguía tenido ese problema.  
  
Entonces, el problema no era del tipo de lectura que hace nuestro documento, sino el tipo de output que tiene nuestro contenido. El contenido (si eres una persona sensata y sabes lo básico de seguridad) debe ser limpiado antes de ejecutar cualquier función que use datos obtenidos de algún formulario.  
  
El procedimiento normal sería algo así:  

**Código :**

```
function limpiarString($string) //función para limpiar strings
   {
      $string = strip_tags($string);
      $string = htmlentities($string);
      return stripslashes($string);  
// si llevaremos esto a mySQL deberímos agregar al final mysql_real_escape_string($string);
   }
```

  
  
La función que nos interesa dentro de esta misma función es _htmlentitites()_, que realiza un ajuste completo de la string y lo convierte en entidad independiente de HTML, entonces, al realizar este proceso **lo convierte a un estilo default que no incluye ñ y acentos**.  
  
Por esa razón algunas veces vemos sitios que usan [CMS](https://www.cristalab.com/tags/cms/) con problemas con los acentos y las ñ sólo en algunas secciones del sitio que llaman datos procesados con esta función.  
  

## La solución

  
**Si estas usando un CMS o algún ajeno que tenga origen no latino, es muy probable que tenga alguna función de limpieza, encuéntrala en entre las funciones**.  
  
Si eres un entusiasta y estas codeando tu mismo la aplicación no olvides agregar estos parámetros a la función _htmlentities()_  
  

**Código :**

```
$string = htmlentities($string, ENT_QUOTES,'UTF-8'); // así de sencillo

   //también podrías usar 
   $string = htmlentities($string, ENT_QUOTES | ENT_HTML401, 'UTF-8')  // Pero eso es otra historia
```

  
  

## Explicación

  
Bien, _ENT\_QUOTES_ es una propiedad que tiene la función que convierte las comillas( " ) y la comilla simple ( ' ), hay muchas otras, si te interesa puedes verificar [las propiedades de la función](http://mx.php.net/manual/en/function.htmlentities.php) en el Manual PHP.  
  
Y el _'UTF-8'_ le especifica a la función que el tipo de set de caracteres(charset) que queremos usar es el UTF-8, que contiene los caracteres latinos como la ñ y las letras con acentos.  
  
Y! eso es todo, espero les sirva, igual tienen ahí un tipo de seguridad anti inyecciones de código ![;)](/foros/images/smiles/icon_wink.gif)