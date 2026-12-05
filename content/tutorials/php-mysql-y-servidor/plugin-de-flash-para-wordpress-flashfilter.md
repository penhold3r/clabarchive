---
title: "Plugin de Flash para Wordpress: FlashFilter"
author: DaHouseCat
date: 2007-05-04
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 24592
originalUrl: https://www.cristalab.com/tutoriales/plugin-de-flash-para-wordpress-flashfilter-c38846l/
---

Muchos [bloggers](https://es.wikipedia.org/wiki/Blog) somos seguidores de Flash y por supuesto no nos gusta el [efecto EOLAS](https://www.cristalab.com/tips/19891/solucion-a-problema-de-flash-en-internet-explorer-por-eolas). Aquel recuadro gris de activación que nos aparece alrededor de las películas de Flash en Internet Explorer.  
  
Para evitar eso en nuestro blog de [Wordpress](https://www.cristalab.com/foros/viewforum.php?f=38) he modificado el plugin FlashFilter desarrollado por [Owen Winkler](http://asymptomatic.net/2005/04/21/1183/flash-filter-plus-and-asysound) para añadirle la librería SWFObject de [Geof Stearn](http://blog.deconcept.com/swfobject/) y con ello conseguimos un plugin que con una sencilla sintaxis y unas leves modificaciones al header de nuestro blog, puede evitar la protección EOLAS en los navegadores como Internet Explorer.  
  

## Instalación:

  
El primer paso es colocar la librería en el servidor, recomendamos copiarla a la raíz del servidor, de esa manera cualquier pagina podrá accederla, por cuestiones de orden, copie la carpeta "js" a su directorio raíz. Así podrá accederla usando una dirección absoluta por ejemplo "**http://www.midominio.com/js/swfobject.js**".  
  

### Edición de Header:

  

![](https://www.cristalab.com/images/tips/wordpress/flashfilter/01.jpg)

  
\*Recuerden reemplazar [www.midominio.com](http://www.midominio.com) por el real que estén usando.  
  
Ahora podemos guardar la modificación.  
  
El ultimo paso, será copiar la carpeta "**flashfilter**" a su directorio de plugins (**/wp-content/plugins/**) En el panel de administración diríjase a la sección de Plugins y active el que dice "Flash Filter Plus with Anti-Eolas Protection".  
  

### Agregar Elemento Flash:

  
Para agregar un elemento flash a un post, solo hay que introducir la siguiente etiqueta de flash:  

**Código :**

```
<flash width="100" height="100">/flashfile.swf</flash>
```

  
  
Y listos para usarlo!  
  

**Código :**

```
<script type="text/javascript" src="http://www.midominio.com/js/swfobject.js"></script>
```

  
  
El siguiente paso será agregar la librería a nuestro tema de WordPress, por lo general el archivo del encabezado se llama "**header.php**", en este buscaremos la etiqueta "" y antes de ella pondremos el siguiente script:  
  
Para más detalles por favor visiten el [Sitio Oficial](http://blog.dahousecat.net/2007/05/03/flashfilter-ahora-con-swfobject/) o lean el archivo "leeme.txt" que se encuentra en el archivo comprimido. Incluye la librería SWFObject 1.5  
  

### Enlaces

  
[DaHouseCat's Blog](http://blog.dahousecat.net/2007/05/03/flashfilter-ahora-con-swfobject/) - Sitio Oficial  
[FlashFilter ahora con SWFObject](http://www.dahousecat.net/plugins/flashfilter.zip) - Formato ZIP - 7.75kb