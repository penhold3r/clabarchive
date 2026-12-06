---
title: "Programar un \"Hola mundo\" con KumbiaPHP"
author: henrystivens
date: 2013-11-04
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 28169
originalUrl: https://www.cristalab.com/tutoriales/programar-un-hola-mundo-con-kumbiaphp-c111839l/
---

En el tutorial anterior [Introducción a KumbiaPHP](https://www.cristalab.com/tutoriales/introduccion-a-kumbiaphp-c111360l/) vimos cómo crear el CRUD más rápido del oeste en solo cuatro líneas de código. Hoy quiero explicarles de manera un poco más detallada como [programar un "Hola mundo" con KumbiaPHP](https://www.cristalab.com/tags/php/). Recuerda revisar los [Manules y Descargas de KumbiaPHP](http://www.kumbiaphp.com/blog/manuales-y-descargas/) de la web oficial para enterarte de más.  
  

## Nueva aplicación con KumbiaPHP

  
Procedemos a la descarga de la última versión: [KumbiaPHP 1.0](https://github.com/KumbiaPHP/KumbiaPHP/archive/master.zip) Una vez terminada la descarga, descomprimimos todo el contenido del archivo _master.zip_ en el directorio web público y renombramos la carpeta con el nombre de nuestro proyecto. Para efecto del ejemplo, llamaremos a nuestro proyecto _kumbiaphp_.  
  
Para comprobar su funcionamiento ingresen a [http://localhost/kumbiaphp/](http://localhost/kumbiaphp/) y deben visualizar la siguiente bienvenida:  
  

![](http://l4c.me/uploads/bienvenida-de-kumbiaphp-1383592562_full550.jpeg)

  
  

## El patrón de diseño MVC en KumbiaPHP

  
Como sabemos PHP nos permite mezclar código html para la vista y código que maneja la lógica de la aplicación en un mismo archivo, si lo están haciendo así dejen de hacerlo así sea para crear aplicaciones muy sencillas.  
  
Cada framework implementa a su manera el patrón [MVC y KumbiaPHP](http://wiki.kumbiaphp.com/Modelo_Vista_Controlador) tiene una muy buena manera de hacerlo, nos da la guía para separar la lógica de la vista:  

  
*   **Modelos:** Representan la información sobre la cual la aplicación opera, su lógica de negocios.  
    
*   **Vistas:** Visualizan el modelo usando páginas web e interactuando con los usuarios de éstas.  
    
*   **Controladores:** Responden a acciones de usuario e invocan cambios en las vistas o en los modelos según sea necesario.  
    

  
  

## El controlador

  
Para crear esta aplicación solo necesitamos un controlador y una vista, no necesitamos modelos ya que no realizaremos tratamiento a la información ni acceso a la base de datos.  
  
Creamos el archivo _say\_controller.php_ dentro de la carpeta _controllers_  
  
_app/controllers/say\_controller.php_  
  

**Código :**

```
<?php 
class SayController extends AppController {
 
    public function hello() 
    {
       
    }
}
```

  
  
El nombre del archivo debe llevar el sufijo _**\_controller**_ hace que **KumbiaPHP** identifique ese archivo como un controlador y el nombre de la clase es **UserController** en notación [Camel Case](https://es.wikipedia.org/wiki/Camel_Case).  
  
Por ejemplo, si queremos nombrar un controlador que contiene más de dos palabras un ejemplo sería _user\_group\_controller.php_ y el nombre de la clase **UserGroupController**.  
  

## La vista

  
Las vistas son automáticamente visualizadas si se sigue la convención de nombrarlas con el mismo nombre de la acción dentro de un directorio con el nombre del controlador en _views_. Por lo tanto creamos el archivo _hello.phtml_ dentro de la carpeta _say_:  
  
_app/views/say/hello.phtml_  
  

**Código :**

```
<h1>¡Hola KumbiaPHP!</h1>
```

  
  

## ¡Hola KumbiaPHP!

  
Ahora sí ingresamos a esta dirección: [http://localhost/kumbiaphp/say/hello/](http://localhost/kumbiaphp/say/hello/) veremos:  
  

![](http://l4c.me/fullsize/hola-kumbiaphp-1383592032.png)

  
  
Las vistas permiten dar formato a la salida al usuario usando PHP embebido en HTML; por esto las vistas poseen extensión _.phtml_, a diferencia de los controladores, que poseen PHP puro, y por esto su extensión _.php_.  
  

## Las URLs en KumbiaPHP

  
Para entender el funcionamiento del framework, es importante entender sus URLs:  
  

![](http://l4c.me/uploads/estructura-de-urls-en-kumbiaphp-1383593607_full550.png)

  
  
En producción, no queremos mostrar el nombre del directorio de instalación de KumbiaPHP. Para esto, simplemente hacemos que nuestro directorio _default/public/_ sea el directorio público del servidor:  
  

![](http://l4c.me/uploads/estructura-de-urls-en-kumbiaphp-en-produccion-1383593832_full550.png)

  
  
En KumbiaPHP no existen las extensiones .php esto porque en primera instancia hay reescritura de URLs y además cuenta con un front-controller encargado de recibir todas las peticiones. Cualquier otra información pasada por URL es tomada como parámetro a la acción, a propósito de nuestra aplicación:  
  

![](http://l4c.me/uploads/parametros-en-las-url-de-kumbiaphp-1383593921_full550.png)

  
  
Esto es útil para evitar que tener estar enviando parámetros GET de la forma _?param1=value&param2=value2_ (esto es, de la forma tradicional como se viene utilizando PHP), la cual revela información sobre la arquitectura de software que se dispone en el servidor. Además, hacen que nuestra URL se vea mal y se pierde SEO.  
  

## Agregando más contenido a la vista

  
KumbiaPHP implementa las variables de instancia lo que significa que todos los atributos definidos en el controller, pasarán automáticamente a la vista. Vamos a agregarle la fecha para que esta sea mostrada en la vista:  
  
_app/controllers/say\_controller.php_  
  

**Código :**

```
<?php
class SayController extends AppController {
 
    public function hello()
    {
           $this->date = date("Y-m-d H:i");
    }
}
```

  
  
Y en la vista la imprimimos así:  
  
_app/views/say/hello.phtml_  
  

**Código :**

```
<h1>¡Hola KumbiaPHP!</h1>
Hoy es <?php echo $date ?>
```

  
  
Lo cual nos da resultado:  
  

![](http://l4c.me/fullsize/hola-kumbiaphp-con-la-fecha-1383592070.png)

  
  
Ahora queremos darle más calidez al saludo y lo volvemos personal pidiéndole el nombre vía parámetro de la siguiente manera:  
  
_app/controllers/say\_controller.php_  
  

**Código :**

```
<?php
class SayController extends AppController {
 
    public function hello($name)
    {
       $this->date = date("Y-m-d H:i");
       $this->name = $name;
    }
}
```

  
  
Y la vista queda así:  
  
_app/views/say/hello.phtml_  
  

**Código :**

```
<h1>¡Hola <?php echo $name ?>! Que lindo es usar KumbiaPHP ¿Verdad?</h1>
Hoy es <?php echo $date ?>
```

  
  
  
Si ingresamos a la siguiente URL: [http://localhost/kumbiaphp/say/hello/cristalab](http://localhost/kumbiaphp/say/hello/cristalab) nos mostrará el saludo junto con el nombre:  
  

![](http://l4c.me/fullsize/hola-kumbiaphp-saluda-a-cristalab-1383592287.png)

  
  

## Hora de decir “Adiós”

  
Ya nuestra aplicación saluda, pero es hora decir “Adiós” y es muy sencillo agregamos la función _goodbye_ en el controller _say_:  
  
_app/controllers/say\_controller.php_  
  

**Código :**

```
<?php
class SayController extends AppController {
 
    public function hello()
    {
       
    }

    public function goodbye()
    {
       
    }
}
```

  
  
Y la vista _hello.phtml_ queda así :  
  
_app/views/say/hello.phtml_  
  

**Código :**

```
<h1>¡Hola que lindo es usar KumbiaPHP ¿Verdad?</h1>
<?php echo Html::link('say/goodbye/', 'Adiós') ?>
```

  
  
Y Agregamos la vista _googbye.phtml_  
  
_app/views/say/googbye.phtml_  
  

**Código :**

```
<h1>Adiós</h1>
<?php echo Html::link('say/hello/', 'Volver a Saludar') ?>
```

  
  
Hemos creado en ambas vistas con la ayuda del helper **Html** usando para ello **Html::link** un enlace a cada acción, y si ingresamos a:  
  
[http://localhost/kumbiaphp/say/hello/](http://localhost/kumbiaphp/say/hello/)  
  

![](http://l4c.me/fullsize/hola-kumbiaphp-con-adios-1383592397.png)

  
  
Veremos un enlace hacía la acción _adios_ del controlador _say_, y si los pulsamos veremos lo siguiente:  
  

![](http://l4c.me/fullsize/kumbiaphp-enlace-de-nuevo-a-saludar-1383592467.png)

  
  
Nótese la url que ha cargado: [http://localhost/kumbiaphp/say/goodbye/](http://localhost/kumbiaphp/say/goodbye/) y si damos clic en el enlace **Volver a saludar** nos lleva de nuevo a la acción _hello_ del controlador _say_.  
  
Una vez más queda demostrado que **KumbiaPHP** es el framework más fácil y rápido para crear y mantener webs y aplicaciones con PHP.  
  
Si tienen alguna duda pueden contactar a los más de **1500 programadores** hispanos que usan KumbiaPHP a través del [IRC](http://webchat.freenode.net/?channels=kumbiaphp), el [grupo en Google de KumbiaPHP](https://groups.google.com/group/kumbia) o el [foro de KumbiaPHP](http://foro.kumbiaphp.com/). Personalmente recomiendo el grupo en Google.  
  
Espero les haya gustado este corto tutorial, y... ¡Vamos por más!  
  
Web oficial: [http://www.kumbiaphp.com](http://www.kumbiaphp.com)  
Proyecto en Github: [https://github.com/KumbiaPHP/](https://github.com/KumbiaPHP/)