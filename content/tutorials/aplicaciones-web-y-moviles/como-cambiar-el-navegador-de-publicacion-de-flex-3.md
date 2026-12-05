---
title: "Cómo cambiar el navegador de publicación de Flex 3"
author: unknown
date: 2008-06-23
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 76455
originalUrl: https://www.cristalab.com/tutoriales/como-cambiar-el-navegador-de-publicacion-de-flex-3-c57720l/
---

La instalación y desinstalación de las betas y release candidate de [Firefox 3](http://www.mozilla.com/firefox/) terminaron por dejarme un caos en mi pc. El navegador por default se "corrompio" y ni Internet Explorer ni Firefox, querían o aceptaban el puesto. Incluso perdí el iconito de los archivos htm, (Los html se salvaron). La solución fue fácil y rápida. Ejecutar el instalador de Firefox 3 en su versión final y todo volvía a la normalidad; o al menos eso creía yo.  
  
Luego, mientras estaba trabajando unos ejemplos en [Flex Builder 3](https://www.cristalab.com/tips/tags/flex), al intentar compilar un proyecto, me apareció este bonito mensaje:  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2604645347_e285c7f034_o.jpg)

  
  

**Error de Flex Builder 3 :**

CreateProcess: "C:\\ARCHIV~1\\MOZILL~1\\FIREFOX.EXE -requestPending -osint -url "%1"" "C:\\Documents and Settings\\Administrador\\My Documents\\Flex Builder 3\\Samples\\bin-debug\\Samples.html" error=3

  
  
Flex no podía mostrarme el proyecto compilado en el navergador por default. Aclarar que si compilaba perfectamente, más no me mostraba el resultado de forma automática. Esto desde luego me creaba la "grandísima" incomodidad de ir al directorio de salida, y ejecutar manualmente el archivo producido.  
  
Entonces pensé que el problema del navegador habría dejado algún error, asi que me di a la tarea de buscar alguna opción en Flex que me pudiera permitir reestablecer el navegador (En ese momento Windows ya me reconocía Firefox 3 como navegador por default).  
  
La solución a mi problema era más sencilla de lo que había pensado, y es la siguiente:  
  
¿Cómo cambiar el navegador por default, en la publicación de proyectos en Flex Builder 3:  
  
Lo primero que debemos hacer, una vez teniendo el Flex abierto, es dirigirnos al menú Window y ejecutar la opción Preferences.  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2604645313_c4d03c1227_o.jpg)

  
  
Nos aparecerá la ventana de configuración de la IDE, ahi debemos dirigirnos al Nodo Web Broswer y nos aparecerá la siguiente opción:  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2605475304_bb8b6fcbed_o.jpg)

  
  
Hacemos clic en el botón New y nos aparecerá la ventanita para agregar un nuevo Navegador de salida  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2604645531_7623ddab06_o.jpg)

  
  
Ahí le ponemos un nombre, y hacemos clic en Browse, y buscamos el directorio del navegador que deseemos agregar, en mi caso Firefox 3.  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2605475508_e1d85986e0_o.jpg)

  
  
Una vez agregado, la pantalla de Navegador nos debe de quedar de la siguiente manera:  
Con la opción Use External Web Browser habilitada, y nuestro Navegador elegido, seleccionado.  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2605475426_24e787a1a3_o.jpg)

  
  
Hacemos clic en Ok y listo, El problema estaba resuelto.  
  
Y desde luego, ya estando ahí quise probar un poco más, y simplemente a manera de comentario final, les dejo una pequeña muestra de que podemos agregar navegadores, a nuestra más entera conveniencia:  
  

![](https://www.cristalab.com/images/tips/flex/navegadorPublicacion/2605632778_e44a5bd42d_o.jpg)

  
  
Espero les sea de utilidad.