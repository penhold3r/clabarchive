---
title: "Quitar flecha al icono de acceso directo en Windows"
author: penHolder
date: 2007-06-03
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 184587
originalUrl: https://www.cristalab.com/tutoriales/quitar-flecha-al-icono-de-acceso-directo-en-windows-c40308l/
---

Este es un sencillo [Tip](https://www.cristalab.com/tips/) para quitar la flechita que aparece en los iconos de **acceso directo** de los archivos de nuestro escritorio en **Windows**.  
  
La cosa es simple:  

*   Nos dirigimos a **inicio > ejecutar** (win+E)  
    
*   Escribimos **regedit**  
    
*   Seguimos la siguiente dirección: **hkey\_Classes\_root/lnkfile** y del lado derecho borramos **isShortCut**  
    
*   Vamos a **hkey\_Classes\_root/piffile** y a la derecha borramos también **IsShortCut**  
    
*   Reiniciamos el PC y ya está.