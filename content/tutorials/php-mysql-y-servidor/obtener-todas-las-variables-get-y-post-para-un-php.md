---
title: "Obtener todas las variables GET y POST para un PHP"
author: siddharta
date: 2006-11-30
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 270829
originalUrl: https://www.cristalab.com/tutoriales/obtener-todas-las-variables-get-y-post-para-un-php-c31736l/
---

Algunas veces necesitamos usar las variables que nos llegan por GET o POST y necesitamos listarlas todas. O, en mi caso, cuando se hace la actualización de php 4 a php 5 algunas aplicaciones dejan de trabajar porque no tienen declaradas correctamente las variables . Por eso hice este sencillo script que aprovecha que las variables GET y POST vienen en un array y las declara con sus respectivos nombres y valores.  
  

**Código :**

```
<?
/***VARIABLES POR GET ***/

$numero = count($_GET);
$tags = array_keys($_GET);// obtiene los nombres de las varibles
$valores = array_values($_GET);// obtiene los valores de las varibles

// crea las variables y les asigna el valor
for($i=0;$i<$numero;$i++){
$$tags[$i]=$valores[$i];
}

/***VARIABLES POR POST ***/

$numero2 = count($_POST);
$tags2 = array_keys($_POST); // obtiene los nombres de las varibles
$valores2 = array_values($_POST);// obtiene los valores de las varibles

// crea las variables y les asigna el valor
for($i=0;$i<$numero2;$i++){ 
$$tags2[$i]=$valores2[$i]; 
}

/*
ahora solo hay que llamar las variables por su nombre
ej: http://misitio.com/estearchivo.php?usuario=cristalab&password=sangre

para verlas solo pones la variable por su nombre
echo "nombre de usuario: ".$usuario."<br>
password: ".$password;

en vez de usar $_GET['usuario'] y $_GET['password']
*/



?>
```

  

### Nota informativa:

  
PHP4 trabajaba por defecto el parametro register\_globals="on" lo que significa que cuando usabas una variable por GET o POST solo la invocabas (ej: para mostrar la variable $usuario de un formulario solo ponias echo $usuario;).  
  
PHP5 por el contrario usa el parametro register\_globals="off" por defecto, como una medida de seguridad y eficiencia del codigo \[ [mas info](http://www.tufuncion.com/variables_globales) \] (ej: para mostrar la variable $usuario de un formulario debes poner echo $\_POST\['usuario'\]; ).  
A pesar de los beneficios de este cambio, muchos scripts antiguos no toman en cuenta este asunto y pueden dejar de funcionar, para esos casos , ( y para que no te pase siquiera por la cabeza poner de nuevo register\_globals en "on" !! ![:twisted:](/foros/images/smiles/icon_twisted.gif) ) es este script.