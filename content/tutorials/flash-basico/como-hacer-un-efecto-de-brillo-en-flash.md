---
title: "Cómo hacer un efecto de brillo en Flash"
author: johndoe20
date: 2007-07-10
category: flash-basico
categoryName: "Flash Básico"
views: 170677
originalUrl: https://www.cristalab.com/tutoriales/como-hacer-un-efecto-de-brillo-en-flash-c42318l/
---

Hola, ¿como están? Ante las preguntas de [Cómo hacer un efecto de brillo en flash](https://www.cristalab.com/foros/p288181.html) en partes específicas de un objeto, y ante la sugerencia de nuestro buen amigo [HernanRivas](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=16889) de que lo publique en la sección de [tips](https://www.cristalab.com/tips/), aquí les dejo este minitutorial que he hecho (el primero que hago) para explicar cómo usar las máscaras para crear este efecto, ya que hay gente nueva en este mundo de [flash](https://www.cristalab.com/tips/tags/flash) que no logra entender del todo su uso.  
  
  
Voy a utilizar una foto de una tornamesa a la que queremos darle un brillo a un lado (sería preferible que bloquees esta capa)  
  

![](https://www.cristalab.com/images/tips/flash/efecto-brillo/1.jpg)

  
  
De ahí creamos en una nueva capa un gráfico que sea la parte a la que quieres dar brillo que nos servirá de máscara (digámosle a este gráfico: **mask**)  
  

![](https://www.cristalab.com/images/tips/flash/efecto-brillo/2.JPG)

  
  
Generemos un gráfico en una nueva capa y le damos un degradado lineal que se desminuya a ambos lados, en donde le damos un valor **alpha = 0**.  
  

![](https://www.cristalab.com/images/tips/flash/efecto-brillo/3.JPG)

  
  
Creamos un keyframe en el frame 20 y movemos de lugar el brillo hasta donde queremos que llegue y le damos un efecto shape (si es un grafico suelto) o motion (si es un símbolo o lo has agrupado)  
  

![](https://www.cristalab.com/images/tips/flash/efecto-brillo/4.JPG)

  
  
Ahora ponemos esta capa entre la segunda capa que creamos y la tornamesa y hacemos click derecho encima de la capa que contiene el segundo gráfico que creamos (al que lo llamamos mask). Seleccionamos mask o máscara (según el idioma de tu flash).  
  

![](https://www.cristalab.com/images/tips/flash/efecto-brillo/5.JPG)

  
  
Y ya está listo. Ya hemos creado el brillo de una manera fácil.  
  

   

  
  
Acá tienen el [archivo fla](https://www.cristalab.com/images/tips/flash/efecto-brillo/final.fla) para que se ayuden si se confunden.  
  
suerte  
  
saludos