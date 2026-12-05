---
title: "Cambiar la ruta del Escritorio en Windows XP y 2000"
author: Dientuki
date: 2008-06-12
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 163287
originalUrl: https://www.cristalab.com/tutoriales/cambiar-la-ruta-del-escritorio-en-windows-xp-y-2000-c57287l/
---

Soy de las personas que se compran un disco de muchos Gb para el PC y luego lo particiona, para separar el sistema operativo en una partición, y los datos en otra partición. Esto sirve para reinstalar el sistema operativo sin tener que hacer un backup en DVD u otro disco, de todos mis archivos importantes.  
  
Con el siguiente tip [Cambiar la ruta de Mis Documentos en Windows XP](https://www.cristalab.com/tips/45125/cambiar-la-ruta-de-mis-documentos-en-windows-xp) me fue posible poner "mis documentos" en otra partición, pero también soy de los que usan el escritorio como lugar de "almacenamiento" para muchas cosas, y tener que hacer una copia de todos esos datos a veces puede ser medio molesto, con lo cual me puse a investigar como cambiar la ruta del escritorio.  
  
Con la ayuda de [Google](https://www.google.com) llegue a un archivo del soporte de Microsoft que [explica claramente](http://support.microsoft.com/kb/242557/es) como hacerlo, simplemente hay que modificar el registro de Windows.  
  

Modificar el registro puede causar que Windows se vuelva inestable o funcione mejor, quien sabe, les aconsejo no tocar nada y antes de hacerlo documentarse bien sobre lo que están por hacer, incluso así, no se garantizan nunca pero nunca nunca buenos resultados

Espero no haberlos asustados ![^^](/foros/images/smiles/icon_miau.gif)  
  
Iremos a Inicio > Ejecutar, ahí tipearemos regedit y presionaremos la tecla enter. Con esto entraremos al editor del registro.  
Navegaremos por las carpetas de la izq. iremos hasta  
  
HKEY\_CURRENT\_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders  
  
Cliquearemos en "User Shell Folders" y a la derecha podremos observar un listado de varias cosas.  
Esa enorme lista son todas las rutas importantes del sistema, haciendo doble click en "Desktop" (Escritorio) podremos modificar su valor, cambiaremos su valor por la ruta que deseamos para nuestro Escritorio (en mi caso "D:\\Escritorio") y listo, a reiniciar la pc para que Windows acepte los cambios.  
También podremos modificar varias rutas mas, así que a tener un poco de cuidado.  
  
Espero que les sea útil, y que algún bondadoso lo pruebe en Windows vista para saber si funciona correctamente.