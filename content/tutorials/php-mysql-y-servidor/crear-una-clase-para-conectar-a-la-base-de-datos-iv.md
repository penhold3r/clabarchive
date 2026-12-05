---
title: "Crear una clase para conectar a la base de datos (IV)"
author: marcosdev
date: 2008-11-21
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 24843
originalUrl: https://www.cristalab.com/tutoriales/crear-una-clase-para-conectar-a-la-base-de-datos-iv-c64592l/
---

Este va a ser el último tip para ir mejorando nuestra clase. Durante todo el recorrido hemos podido ver una evolución de nuestra clase, ganando abstracción, ganando flexibilidad y ahora vamos a ganar capacidad gestión de errores.  
  
Un problema que podemos tener al trabajar con nuestra base de datos, es que ésta no esté disponible en un momento determinado por que esté sobrecargada o por que no hay posibilidad de conexión. Por ello, debemos controlar que si no tenemos conexión a la base de datos, la ejecución de nuestra aplicación sea detenida inmediatamente (en el caso de que el uso de la base de datos sea crítico y nuestra aplicación sea 100% dependiente de la conexión a la base de datos.  
  
Existen multitud de formas de controlar y gestionar los errores. PHP nos da ciertas herramientas para intentar capturar estas situaciones. En el ejemplo vamos a utilizar la función **_[exit](http://es2.php.net/manual/es/function.exit.php)_**, que permite detener inmediatamente la ejecución de nuestro script, y también la función **_[error\_log](http://es2.php.net/error_log)_** que permite registrar en el log de errores de nuestro servidor web un evento, en nuestro caso, una frase identificadora para que podamos saber cuando ha pasado el problema. Si tenemos un hosting contratado (no un servidor dedicado), es prácticamente seguro que no tendremos acceso al fichero de logs del servidor web, pero lo bueno de esta función es que también es capaz de guardar el registro que nosotros queramos en un determinado fichero o incluso mandar un e-mail a una determinada cuenta. Recomiendo mirar la documentación por que además de las capacidades citadas, permite más opciones, las cuales puedes ser muy útiles para nuestra aplicación.  
  
Lo que vamos a hacer es modificar la función pública conectar() de la clase Db. En dicha función vamos a detectar si nuestra conexión ha fallado, y si se da el caso, registrar dicho error para luego diagnosticar el problema, además de mostrar un error por pantalla avisando al visitante de existe un problema con nuestra aplicación.  
  

**Código :**

```
/*Realiza la conexión a la base de datos.*/
private function conectar(){
   switch ($this->tipo){
      case 'mysql':       $link=mysql_connect($this->servidor, $this->usuario, $this->password);
                          if ($link){
                             mysql_select_db($this->base_datos,$this->link);
                             @mysql_query("SET NAMES 'utf8'");
                          }
                          break;

      case 'postgress':   $link=pg_connect("host=".$this->servidor." dbname=".$this->base_datos." user=".$this->usuario." password=".$this->password)
                          break;
      break;
   }
   if (!$link){
      error_log(0,'Problema de conexión a la base de datos.');
      exit('Perdonen las molestias. Tenemos un problema técnico. Esperamos resolverlo en los próximos minutos');
   }else{
      $this->link=$link;
   }
}
```

  
  
[Descargar fichero Db.class.php actualizado (en formato UTF8)](http://www.marcosdev.com/www.marcosdev.com/ejemplos/clase-base-de-datos-iv/archivos.zip)  
  
Con esto ponemos fin a una pequeña colección de tips. Espero que esto les haya servidor para ir aprendiendo como poder crear y desarrollar una clase, utilizar un patrón de diseño y crear niveles de abastracción.  
  
Temas relacionados:  
  
[Crear una clase para conectar a la base de datos](https://www.cristalab.com/tips/63332/crear-una-clase-para-conectar-a-base-de-datos-con-php.html)  
[Crear una clase para conectar a la base de datos (II)](https://www.cristalab.com/tips/63728/crear-una-clase-para-conectar-a-base-de-datos-con-php-ii.html)  
[Crear una clase para conectar a la base de datos (III)](https://www.cristalab.com/tips/63960/crear-una-clase-para-conectar-a-la-base-de-datos-iii.html)