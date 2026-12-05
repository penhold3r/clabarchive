---
title: "Intellisense para jQuery en Visual Studio 2008"
author: Reymond
date: 2009-01-05
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 18782
originalUrl: https://www.cristalab.com/tutoriales/intellisense-para-jquery-en-visual-studio-2008-c66528l/
---

jQuery es una de las librerías mas potentes de JavaScript que existen actualmente, es ampliamente utilizada con sistemas creados en PHP, para .NET existe aun muy poca difusión ([hasta ahora](https://www.cristalab.com/blog/jquery-ira-incluido-en-el-visual-studio-de-microsoft-c62025l/)) principalmente por que se maneja un tanto diferente el acceso a los elementos (ID's o clases), ASP compila y renombra los controles de acuerdo a la pagina o anidación donde se encuentren, pero eso va para otro post.  
  

[![](https://www.cristalab.com/images/tips/stuff/intellisense/intellisense01.png)](http://jquery.com/)  

  
Requerimientos para que funcione el Intellisense en Visual Studio 2008:  

  
*   Microsoft Visual Studio 2008 SP1 o Visual Web Developer 2008 Express SP1, ambos requieren ser [obligatoriamente SP1](http://msdn.microsoft.com/en-us/vstudio/cc533448.aspx) por la corrección que tienen para el Intellisense para JavaScript.  
    
*   [Parche para detectar los archivos "-vsdoc.js"](http://code.msdn.microsoft.com/KB958502/Release/ProjectReleases.aspx?ReleaseId=1736) para cuando una librería de JavaScript es referenciada en el código, el archivo "-vsdoc.js" lo que contiene son XML con ayuda para el Intellisense.  
    
*   La librería de jQuery y su archivo de ayuda para Visual Studio, ambos se pueden descargar de la [pagina oficial de jQuery](http://docs.jquery.com/Downloading_jQuery#Current_Release), es importante recalcar que tienen que descargar la misma versión de ambos archivos, tal y como lo muestra la imagen:  
    

  
  

[![](https://www.cristalab.com/images/tips/stuff/intellisense/intellisense02.jpg)](http://docs.jquery.com/Downloading_jQuery#Current_Release)

  
  
Una vez que tienen todos estos requerimientos en su máquina, lo único necesario para que funcione jQuery es agregar ambos archivos JavaScript en la carpeta de JavaScript de su proyecto.  
  

![](https://www.cristalab.com/images/tips/stuff/intellisense/intellisense03.jpg)

  
  
Existen 2 maneras de agregar jQuery a tus webforms una es vía **<script>** y la otra es vía el **<asp:scriptmanager/>**, ambas soportan el Intellisense para jQuery.  
  
Ejemplo vía script:  
  

**Código :**

```
<head runat="server">
<title>Jugando con jQuery en Visual Studio 2008</title>
<script src="js/jquery-1.2.6.js" type="text/javascript"></script>
</head>
```

  
  
Hecho esto pueden usar el Intellisense en Visual Studio 2008 y hacer las tareas un poco mas sencillas.