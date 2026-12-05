---
title: "Cómo personalizar el botón de inicio de Windows"
author: Kinduff
date: 2007-09-05
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 63277
originalUrl: https://www.cristalab.com/tutoriales/como-personalizar-el-boton-de-inicio-de-windows-c45179l/
---

Esta es una bonita solución que te podrá ayudar en algunos de tus problemas de creatividad y distinción. Con este [tip](https://www.cristalab.com/tips/) podrás cambiar el nombre de tu barra de incio para que diga tu nombre u otra cosa.  
  
Lo primero que tienes que hacer es bajarte un programa que se llama [Resource Hacker](http://www.angusj.com/resourcehacker/) (ResHacker) que sirve para modificar "exe" alterando sus valores, iconos, cursores, etc.  
  
[Descargar](http://delphi.icm.edu.pl/ftp/tools/ResHack.zip)  
  
Después vamos a **Incio>Mi Pc>X:\*>Windows**  
Localizamos un archivo que se llama **explorer.exe**, copiamos y pegamos. Esto con el fin de hacer una copia de seguridad por si nos falla el proceso o por si quieres jugar con algunas otras cosas.  
  

![](https://www.cristalab.com/images/tips/hack/ResHacker/13365137oe0.png)

  
  
Ahora descomprimimos el archivo "ResHack.zip" y abrimos el ejecutable:  
  

![](https://www.cristalab.com/images/tips/hack/ResHacker/20040828sv2.png)

  
  
Después vamos a **File>Open** y navegamos por **Mi Pc>X:\*>Windows** y buscamos el archivo **explorer.exe** y finalmente lo abrimos:  
  

![](https://www.cristalab.com/images/tips/hack/ResHacker/31426111lz5.png)

  
  
En el menú de la derecha van a ver partes modificables del explorer. Ahora vamos a una paleta que dice **"String Table"** le damos en el icono de **"+"** y vamos a la otra paleta con el numero **37**, damos clic al **"+"** y seleccionamos "la flor" con el numero **3082**:  
  

![](https://www.cristalab.com/images/tips/hack/ResHacker/66341349mr4.png)

  
  
Ahora va a haber un script que dice:  
  

STRINGTABLE  
LANGUAGE LANG\_SPANISH, 0x3  
{  
578, "Inicio"  
579, "Se produjo un error interno y una de las ventanas que estaba utilizando se ha cerrado."  
580, "Restricciones"  
581, "Esta operación ha sido cancelada debido a las restricciones especificadas para este equipo. Póngase en contacto con el administrador del sistema."  
590, "Ocultando sus iconos de notificación inactivos..."  
591, "Para ver los iconos ocultos, haga clic en este botón."  
}

  
  
En la parte donde dice inicio:  
  

578, **"Inicio"**

  
  
Ahí le vamos a poner lo que nosotros queramos. En este caso voy a poner **"Cristalab"** y quedara así el script:  
  

STRINGTABLE  
LANGUAGE LANG\_SPANISH, 0x3  
{  
578, "Cristalab"  
579, "Se produjo un error interno y una de las ventanas que estaba utilizando se ha cerrado."  
580, "Restricciones"  
581, "Esta operación ha sido cancelada debido a las restricciones especificadas para este equipo. Póngase en contacto con el administrador del sistema."  
590, "Ocultando sus iconos de notificación inactivos..."  
591, "Para ver los iconos ocultos, haga clic en este botón."  
}

  
  
Ahora le damos en un botón arriba del script que dice **"Compile Script"**, enseguida vamos a **File>Save** y listo.  
  
Para ver tu botón en acción en Windows utiliza **Control + Alt. + supr.** y busca en la paleta de procesos la que diga **"explorer.exe"**, selecciónala y haz clic en el botón que diga **"Terminar Proceso"** y enseguida ve a la paleta que dice **Aplicaciones** y haz clic en **Tarea Nueva** y escribe **"explorer.exe"**.  
Esto se hace para actualizar el explorer y que agarre las modificaciones que hicimos.  
  
Si esto se te hace muy complicado solo **Reinicia**.  
  
Así es como se ve en acción:  
  

![](https://www.cristalab.com/images/tips/hack/ResHacker/45921879jv5.png)

  
  
**Notas:**  
\- _X:_\* _- Corresponde al valor de la letra de la unidad donde tengas tu windows._  
_\- Si te equivocaste lo echaste a perder simplemente ve por tu copia (backup) del explorer.exe y remplázala por la modificada.  
\- A veces el antivirus te va a botar diciendo que hay unos errores o que algún programa trata de acceder a algún dll o ejecutable. No hagas caso, es porque modificaste el explorer._