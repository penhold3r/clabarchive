---
title: "Depura páginas en diferentes dispositivos con Adobe Edge Inspect"
author: Zguillez
date: 2012-10-14
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 18364
originalUrl: https://www.cristalab.com/tutoriales/depura-paginas-en-diferentes-dispositivos-con-adobe-edge-inspect-c108246l/
---

Siguiendo la presentación de las novedades mostradas por Adobe en el [Tour "Create the Web"](https://www.cristalab.com/blog/evento-create-the-web-en-londres-c108170l/) tenemos [Adobe Edge Inspect](https://www.cristalab.com/tags/edge/), una aplicación que nos permite controlar y testear de forma remota nuestras páginas optimizadas para dispositivos móviles (iPhone, iPad, Kindle, o cualquier smartphone/tablet con Android).  
  
El sistema utiliza una sincronización entre el ordenador y el dispositivo móvil que hace que cualquier modificación de código HTML o CSS que realicemos en el documento desde nuestro ordenador se visualice automáticamente en el dispositivo, sin necesidad de actualizar el fichero en el servidor y tener que refrescar el navegador.  
  
La aplicación permite sincronizar varios dispositivos a la vez (aunque la versión gratuita sólo permite uno), lo que nos permite realizar cambios en el documento y visualizarlos automáticamente en todos ellos. Esto agiliza de manera muy considerable el desarrollo de sitios adaptados a diferentes resoluciones de pantalla.  
  
Para poder trabajar con Edge Inspect, aparte de tener instalada la aplicación (que podemos descargar de forma gratuita desde [Adobe Creative Clound](https://creative.adobe.com/)) necesitamos tener instalada una extensión para Chrome. También necesitaremos tener instalada una aplicación nativa en nuestro dispositivo.  
  
En los siguientes enlaces podemos descargar estos requisitos:  

*   [http://www.adobe.com/go/edgeinspect\_chrome](http://www.adobe.com/go/edgeinspect_chrome)  
    
*   [http://www.adobe.com/go/edgeinspect\_ios](http://www.adobe.com/go/edgeinspect_ios)  
    
*   [http://www.adobe.com/go/edgeinspect\_android](http://www.adobe.com/go/edgeinspect_android)  
    

  
  
Para mostrar el funcionamiento ejecutaremos la aplicación Adobe Edge Inspect y abriremos cualquier página en el navegador. Por ejemplo la página de la guía de instalación de Adobe Edge. Teniendo la extensión instalada veremos el icono de Adobe Inspect en la barra de extensiones de Chrome.  
  

![](http://clabie.com/uploads/507a127c03055a0937000008_m.png)

  
  
El siguiente paso será ejecutar también la aplicación de Adobe Edge Inspect en nuestro dispositivo. En este caso yo voy a utilizar mi iPhone.  
  
Al tener las dos aplicaciones abiertas veremos que Inspect crea el vínculo entre ambas. Hay que tener en cuenta que para que se genere el vínculo, todas las conexiones se han de realizar desde la misma red.  
  

![](http://clabie.com/uploads/507a146d03055a0937000015_o.png)

  
  
Desde Chrome también puedo ver que estoy conectado a mi iPhone.  
  

![](http://clabie.com/uploads/507a125e03055a0937000007_o.png)

  
  
Ahora, para ver Inspect en acción, pulsaremos en el icono de código "<>" situado a la derecha del nombre de la conexión, lo que nos abrirá una ventana de Debug que nos mostrará todas las páginas web que tenemos abiertas en el navegador.  
  

![](http://clabie.com/uploads/507a129c03055a0937000009_o.png)

  
  
Pulsando en el enlace iniciaremos la sincronización de la página en todos los dispositivos conectados.  
  

![](http://clabie.com/uploads/507a12b703055a093700000a_o.png)

  
  
Podremos comprobar que en este caso, visualizo la misma página dentro del iPhone.  
  

![](http://clabie.com/uploads/507a141403055a0937000011_o.png)

  
  
Si cambiando a la pestaña "Elements" veremos el código HTML y CSS de la página web.  
  

![](http://clabie.com/uploads/507a12d203055a093700000b_o.png)

  
  
Esta visualización nos permite navegar a través del código fuente de la página seleccionando tags y propiedades. Por ejemplo seleccionaré la división que contiene el bloque de texto del documento.  
  

![](http://clabie.com/uploads/507a130903055a093700000d_o.png)

  
  
Esta selección queda reflejada automáticamente en el iPhone mostrándonos las dimensiones de la división y los márgenes o paddings.  
  

![](http://clabie.com/uploads/507a142b03055a0937000012_o.png)

  
  
También nos permite modificar parámetros dentro de los estilos del documento CSS. Por ejemplo modificaré el ancho del margen izquierdo.  
  

![](http://clabie.com/uploads/507a132503055a093700000e_o.png)

  
  
Esta modificación se refleja automáticamente en el iPhone.  
  

![](http://clabie.com/uploads/507a144003055a0937000013_o.png)

  
  
De la misma manera podemos modificar el código HTML, por ejemplo las dimensiones de la imagen.  
  

![](http://clabie.com/uploads/507a133b03055a093700000f_o.png)

  
  
Y todos los cambios se irán visualizando sin necesidad de actualizar el fichero o refrescar ninguna ventana de navegador en ninguno de nuestros dispositivos.  
  

![](http://clabie.com/uploads/507a145703055a0937000014_o.png)

  
  
Esta es sin duda una herramienta que será imprescindible cuando queramos crear sitios con un diseño adaptable (responsive design).