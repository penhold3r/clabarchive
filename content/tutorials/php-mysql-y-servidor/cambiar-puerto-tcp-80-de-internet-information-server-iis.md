---
title: "Cambiar Puerto TCP 80 de Internet Information Server (IIS)"
author: RattaMono
date: 2007-02-17
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 163026
originalUrl: https://www.cristalab.com/tutoriales/cambiar-puerto-tcp-80-de-internet-information-server-iis-c35085l/
---

Leyendo el tutorial de ramiro\_olvera sobre como [correr IIS y Apache al mismo tiempo](https://www.cristalab.com/tutoriales/128/instalar-apache-internet-information-server-iis--y-mysql-en-windows), me di cuenta de que había algo que no me gustaba. Yo uso mucho más Apache, uso PHP. ASP es como un juego en mi PC, entonces sería lógico que Apache tuviera el puerto predeterminado (80) y IIS cualquier otro, en este caso 8080.  
  
Pues manos a la obra. Vayan a **Inicio -> Ejecutar**, y peguen lo siguiente  

%SystemRoot%\\system32\\inetsrv\\iis.msc

  
Una vez apretado enter, debería salir una ventana con el nombre de "Servicios de Internet Information Server" (Si tienen el IIS instalado). Luego, nos ubicamos como indica la imagen (Lógicamente, el nombre de equipo y sitio cambian. Por lo general el sitio se llama "Sitio Web Predeterminado":  

[![](http://img160.imageshack.us/img160/5246/toma1xv7.png)](http://img62.imageshack.us/img62/4506/toma1wl6.png)

  
Clickean en propiedades, y debería aparecer una ventana de propiedades, ahí cambiamos el puerto a nuestro gusto (8080 en este caso):  

[![](http://img59.imageshack.us/img59/9906/toma2zj0.png)](http://img59.imageshack.us/img59/9906/toma2zj0.png)

  
Si no hay pantallazo azul, o la PC explota sin razón, todo salió bien:  

[![](http://img267.imageshack.us/img267/3218/toma3ke9.png)](http://img255.imageshack.us/img255/4690/toma3un3.png)

  
Sí, todo esta _"bien"_.