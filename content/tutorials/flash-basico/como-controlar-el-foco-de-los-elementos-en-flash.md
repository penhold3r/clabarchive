---
title: "Cómo controlar el foco de los elementos en Flash"
author: psycho-vnz
date: 2008-10-28
category: flash-basico
categoryName: "Flash Básico"
views: 16410
originalUrl: https://www.cristalab.com/tutoriales/como-controlar-el-foco-de-los-elementos-en-flash-c63268l/
---

A veces, en el desarrollo de una pagina web o proyecto web, podemos pasar por alto el uso de la tecla "**TAB**", y puede darse el caso en donde un usuario presione esta tecla en el momento en que se encuentre llenado un formulario hecho en flash.  
  
En este tip muestro cómo podemos controlar el foco en clip de películas, botones y campos de texto.  
  
Para lograr esto en [Flash](https://www.cristalab.com/tips/tags/flash), podemos utilizar la propiedad "**tabIndex**"(disponible en AS2 yAS3), que nos permite asignarle un numero de respuesta a cada elemento. Esta propiedad aplica para clip de películas, botones y campos de textos, e indica el orden en el que serán tabulados los elementos.  
  
Ejemplo de elementos en orden no lógico:  
  
     
  
Como se ve en el ejemplo anterior los elementos responden en un orden no correcto ya que primero se debería de hacer foco en los campos de nombres luego los dos apellidos, email, teléfono y por ultimo dirección, como en el ejemplo a continuación:  
  
     
  
Para lograr este orden de respuesta puedes hacerlo colocando estas pocas líneas de código:  
  
![](https://www.cristalab.com/images/tips/flash/foco/foco01.jpg)  
  
Espero que se les sea útil en alguno de sus proyectos  
  
**\[[Descargar archivos](https://www.cristalab.com/images/tips/flash/foco/ejemplos.zip)\]**