---
title: "Quitar la contraseña de administrador a Windows XP"
author: FeNtO
date: 2007-05-31
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 1388102
originalUrl: https://www.cristalab.com/tutoriales/quitar-la-contrasena-de-administrador-a-windows-xp-c40224l/
---

En varias ocasiones, me ha pasado que a algún usuario, por diversas razones se le olvidó la contraseña, alguien se la cambió o se le olvidó dárnosla en el momento de entregarnos su computadora para trabajar con ella, etc, etc, por lo que es necesario quitar o establecer otra contraseña.  
  
Cuando eso ocurra, debemos quitársela a la cuenta de Administrador y desde ahí manejar a nuestro antojo la computadora y sus cuentas.  
  
También es posible cambiárselas a todas, sin embargo sólo especificaré sobre la contraseña del Administrador, en caso de querer cambiar otra contraseña sólo es necesario cambiar el nombre de la cuenta.  
  
**Para esto necesitaremos algunas cosas:**  
Primero la imagen del Distro de linux Austrumi que pueden descargar [aqui](http://prdownloads.sourceforge.net/austrumi/austrumi-0.9.2.iso?download), un quemador de CD's, y un disco virgen.  
  
Después de haberla bajado con algún programa de quemado, (todos los que conozco queman imágenes ISO), quemaremos el disco virgen con la imagen de el distro Austrumi.  
  
Ya con nuestro CD listo configuramos nuestra computadora para que bootee desde el CD Room (esto se hace en el Bios) e introduciremos el CD que quemamos anteriormente.  
  
**Ahora seguiremos los siguientes pasos:**  

*   Cuando boote escribimos **nt\_pass**.  
    
*   Seleccionamos la partición por defecto: **1**.  
    
*   Seleccionamos la ruta del registro, por default es: **WINDOWS/System32/config**.  
    
*   Seleccionar **edición de usuario y contraseña**.  
    
*   Seleccionar **administrador**.  
    
*   Escribimos **n** para que nunca caduque la contraseña.  
    
*   Escribimos **\*** (muy importante el asterisco) para que la contraseña sea en blanco  
    
*   Escribimos **y** para confirmar que queremos cambiar  
    
*   Escribimos **!**  
    
*   Escribimos **q**  
    
*   Escribimos **y** para guardar los cambios.  
    
*   Escribimos **n** para que no corra de nuevo el programa.  
    
*   Quitamos el CD y reseteamos la máquina.

Después de esto, realizará una comprobación al inciar Windows XP, dejemosla que lo haga y cuando reinicie, listo! nuestra cuenta de administrador estará en blanco.