---
title: "Colocar texto al lado del reloj en Windows XP"
author: unknown
date: 2008-01-14
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 32501
originalUrl: https://www.cristalab.com/tutoriales/colocar-texto-al-lado-del-reloj-en-windows-xp-c51045l/
---

En este [Tip](https://www.cristalab.com/tips/) mostraré cómo colocar algún texto (por ejemplo tu nombre) al lado del reloj en Windows XP.  
  
Lo que debemos hacer es editar en el registro (Ejecutar > Regedit) los valores **s1159**, **s2359** y **sTimeFormat** que se encuentran en **HKEY\_CURRENT\_USER\\Control Panel\\International**, para eso utilizaremos un archivo .**reg**:  
  
Abrimos un editor de texto (Notepad por ejemplo) y escribimos:  
  

Windows Registry Editor Version 5.00  
  
\[HKEY\_CURRENT\_USER\\Control Panel\\International\]  
  
"s1159"=" MiTexto"  
"s2359"=" MiTexto"  
"sTimeFormat"="HH:mm:ss:tt"  

  
  
Recuerda respetar el espacio después de las comillas y antes de MiTexto.  
Guardamos con cualquier nombre pero asegurándonos de escribir al final la extensión .reg (por ejemplo TextoReloj.**reg**).  
  
Después ejecutamos el archivo .reg y nos preguntará si queremos agregar esa clave al registro a lo que responderemos que sí.  
Los cambios se aplicaran es unos instantes pero es recomendable **reiniciar** ya que el texto puede aparecer sin centrar.  
  

![](https://www.cristalab.com/images/tips/hack/clockwin/Clock.gif)

  
Para quitarlo simplemente editamos el archivo de esta manera y lo ejecutamos.  
  

Windows Registry Editor Version 5.00  
  
\[HKEY\_CURRENT\_USER\\Control Panel\\International\]  
  
"s1159"=""  
"s2359"=""  
"sTimeFormat"="HH:mm:ss"  

  
  
Espero les sirva ![^^](/foros/images/smiles/icon_miau.gif)