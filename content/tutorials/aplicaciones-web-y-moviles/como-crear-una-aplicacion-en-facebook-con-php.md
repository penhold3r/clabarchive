---
title: "Como crear una aplicación en Facebook con PHP"
author: psycho-vnz
date: 2011-06-15
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 31958
originalUrl: https://www.cristalab.com/tutoriales/como-crear-una-aplicacion-en-facebook-con-php-c98521l/
---

Hace algún tiempo escribí un tip en Cristalab de cómo crear una aplicación [Hello World en Facebook utilizando PHP](https://www.cristalab.com/tutoriales/crear-aplicacion-hello-world-en-facebook-con-php-c73492l/), pero ya hace mucho de ello, y como estamos en un área de constante evolución, el tip ya se encuentra obsoleto con los constantes cambios que le han realizado a la famosa red de amigos en Internet.  
  
Los requisitos que necesitamos para crear una aplicación en Facebook son:  

  
*   Una cuenta en Facebook, la cual debe de estar en el grupo de desarrolladores de Facebook (http://www.facebook.com/developers/)  
    
*   Un servidor web con PHP y que tenga la librería cURL instalada.  
    

  

NOTA: Como tengo mi cuenta de Facebook configurada en ingles los textos e imágenes de este tip aparecen en dicho idioma, pero no creo que no sea una barrera si quieres aprender.

  
Lo primero que hacemos es ir al área de [Facebook Developer](https://www.facebook.com/developers/") y aceptar que la aplicación de Developers pueda acceder a nuestros datos.  
  

![](http://l4c.me/fullsize/tip-facebook-1-1308106031.jpg)

  
Depues veremos un botón en la parte superior derecha de la pantalla(que en mi caso dice “Set Up New Application”) que nos permitirá crear nuestras aplicaciones.  
![](http://l4c.me/fullsize/tip-facebook-2-1308106069.jpg)  
Luego de presionar el botón, lo primero que veremos será una pantalla que nos preguntara como se llamara nuestra aplicación super-hiper-mega-cool y que debemos aceptar los términos y condiciones de Facebook.  
  

![](http://l4c.me/uploads/tip-facebook-3-1308106177_full550.jpg)

  
Al presionar el botón “Create App” registramos la aplicación y lo que nos queda es especificar cuál es el URL en donde se encuentran los archivos de nuestra aplicación.  
  
Es importante mencionar que Facebook no aloja los archivos de nuestras aplicaciones, por eso mencione al principio de este artículo que necesitamos de un hosting en donde colocar los archivos de la aplicación.  
  

### ¿Pero si Facebook no aloja nuestro archivos, como le decimos en donde están los archivos de mi aplicación super-hiper-mega-cool?

  
Sencillo, eso lo configuramos en sección “Facebook Integration” de nuestra aplicación.  
  
Vayamos a la sección “Facebook Integration” de nuestra aplicación y en donde dice “CanvasPage” colocamos el nombre de nuestra aplicación, en mi caso psychoblogapp el cual va a ser el URL de mi aplicación en Facebook para que los usuarios puedan acceder a ella (http://apps.facebook.com/psychoblogapp/). Luego en “Canvas URL” colocamos la ruta mi servidor en donde se encuentran los archivos de la aplicación, en mi caso los archivos de la aplicación están en [http://www.psycho.hielocreativo.com/ejemplos/01/](http://www.psycho.hielocreativo.com/ejemplos/01/)  
![](http://l4c.me/uploads/tip-facebook-4-1308106206_full550.jpg)  
\[nota\]NOTA: En la sección de Facebook Integration obtenemos el “Application ID” y “Application Secret” que es necesario cuando trabajamos con la librería de Facebook./nota\]  
Estamos listos por la parte de la configuración en Facebook, ahora vamos a codificar un poco. Abrimos nuestro editor de código favorito, creamos un documento en blanco y lo guardamos con el nombre index.php y en el colocamos el siguiente código:  

**Código :**

```
<?php
echo 'Hola clabers, soy una aplicacion super-hiper-mega-cool';
```

  
Subimos el archivo a nuestro servidor a la capeta que especificamos en el “Canvas URL”, vamos al URL de nuestra aplicación en Facebook y gualá, allí esta la aplicación funcionando.  
  
Ahora bien, para poder acceder al id del usuario lo hacemos de la siguiente manera, abrimos el archivo index.php y modificamos su contenido por:  

**Código :**

```
<?php
// Aqui colocamos el ID de nuestra aplicación en Facebook que lo obtenemos en la sección de "Facebook Integration" 
de nuestra aplicación
$app_id = "YOUR_APP_ID";
// Aqui colocamos el canvas(URL) de nuestras aplicación en Facebook
// en mi ejemplo seria http://apps.facebook.com/psychoblogapp/
$canvas_page = "YOUR_CANVAS_PAGE_URL";

// URL para que el usuario instale nuestra aplicacin en su perfil
$auth_url = 'http://www.facebook.com/dialog/oauth?client_id='
    . $app_id . '&redirect_uri=' . urlencode( $canvas_page );
 
$signed_request = $_REQUEST['signed_request'];
 
list($encoded_sig, $payload) = explode('.', $signed_request, 2);
 
$data = json_decode(base64_decode(strtr($payload, '-_', '+/')), true);
 
// Preguntar si obtenemos el id del usuario
if ( empty ( $data['user_id'] ) )
{
   // Redireccion al dialogo de instalación
    echo( '<script type="text/javascript"></script>"' );
}
else
{
    echo ( 'Hola claber, tu ID en Facebook es: ' . $data['user_id'] );
}
```

  
Si entramos de nuevo a la aplicación en Facebook deberíamos de ver algo como esto.  
  

![](http://l4c.me/fullsize/tip-facebook-5-1308106233.jpg)

  
En el siguiente tip explicare como integrar la librería de Facebook con [Codeigniter](https://www.cristalab.com/tutoriales/introduccion-al-framework-codeigniter-c65436l/) y hacer algunas búsquedas en las tablas de Facebook.  
  
Para mas info pueden consultar la documentación oficial de Facebook en [http://developers.facebook.com/.](https://developers.facebook.com/.)