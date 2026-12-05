---
title: "Obtener la imagen thumb de un video de YouTube"
author: Hernán
date: 2011-02-14
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 46337
originalUrl: https://www.cristalab.com/tutoriales/obtener-la-imagen-thumb-de-un-video-de-youtube-c95120l/
---

Hace un tiempo tuve que armar una galería de videos, dónde lo mejor era usar YouTube para subirlos. El problema era ¿Como obtener el frame del video subido a YouTube? La miniatura de preview que youtube pone.  
  
La solución es más simple de lo que creen, solo tienen que saber esta URL:  
  

**Código :**

```
http://img.youtube.com/vi/VIDEO_ID/0.jpg
```

  
  

## Ejemplo de Uso

  
  
Imaginen el siguiente video:  
  

   

  
Para dar con el thumbnail para presentarlo deben hacer:  
  

![](https://img.youtube.com/vi/UfPOWR1TnWc/0.jpg)

  
También pueden tener 3 imágenes más:  
  

![](https://img.youtube.com/vi/UfPOWR1TnWc/1.jpg) ![](https://img.youtube.com/vi/UfPOWR1TnWc/2.jpg) ![](https://img.youtube.com/vi/UfPOWR1TnWc/3.jpg)

  
  
Y para ser sincero, si quieren un icono de una camarita, pongan 4.jpg ![XD](/foros/images/smiles/icon_lol.gif)  
  

![](https://img.youtube.com/vi/UfPOWR1TnWc/4.jpg)

  
  
Espero les sea de utilidad.