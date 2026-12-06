---
title: "Buscar imágenes de un determinado color en Google"
author: "[Ray]"
date: 2009-03-23
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 28726
originalUrl: https://www.cristalab.com/tutoriales/buscar-imagenes-de-un-determinado-color-en-google-c70548l/
---

Recientemente me enteré sobre un truco para buscar imágenes de determinado color en [Google](https://www.cristalab.com/tags/google/), y aunque [ya lo publiqué](http://www.ray-page.site40.net/?p=64) en mi web (como nadie lo visita ![:cry:](/foros/images/smiles/icon_cry.gif) ) lo quíse publicar por acá.  
  
Me pareció interesante porque muchos quizás no conozcan esta función de Google.  
Supongamos que usaremos el ejemplo de buscar "cristalab", nos resultaría una URL parecida a esta:  
  

**Código :**

```
http://images.google.com.mx/images?&q=cristalab
```

  
  
Si bien es cierto que si buscamos "cristalab+azul" tendremos también buenos resultados basados en que las imágenes serán azules, pues este [tip](https://www.cristalab.com/tips/obtener-paleta-de-colores-desde-una-imagen-en-photoshop-c42282l/) nos asegurará de que el color azul predomine en la imágen.  
  

## ¿Cómo funciona la URL?

  
Fácil, _images?_ es para buscar las imágenes, luego los “&” son parámetros, y la “q” es de query (en inglés es solicitar).  
Para realizar el truco añadimos el siguiente parámetro:  
  

**Código :**

```
&imgcolor=blue
```

  
  
En donde especificamos que el color de la imagen que necesitamos será _blue_ ó azul.  
De esta forma podemos ser más estrictos con los resultados, que se mostrarán.  
  
No es posible poner cualquier color, además de que deben de ser en inglés solo se pueden usar unos pocos, los cuales se los enlisto a continuación:  
  

  
red  
blue  
green  
teal  
purple  
yellow  
orange  
pink  
white  
gray  
black  
brown  

  
  
De tal forma que la URL quedaría finalmente así:  
  

**Código :**

```
http://images.google.com.mx/images?&q=cristalab&imgcolor=blue
```

  
  
Y con esto concluyo, claro esta que por más que pongamos "cristalab" solo, aparecerá el logo en azul porque solo así existe, pero a la hora de buscar por ejemplo un ave o una flor creo que el truco nos serviría de mucho ![:wink:](/foros/images/smiles/icon_wink.gif)  
  
Sin nada más que escribir los dejo con el link de fuente:  
  
[http://googlesystem.blogspot.com/2009/03/find-images-that-contain-certain-color.html](https://googlesystem.blogspot.com/2009/03/find-images-that-contain-certain-color.html)