---
title: "Agregar meneame y delicious a blog en Blogger"
author: Drakedalfa
date: 2006-08-27
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 32471
originalUrl: https://www.cristalab.com/tutoriales/agregar-meneame-y-delicious-a-blog-en-blogger-c27832l/
---

Con este codigo puedes agregar los botones que vemos en muchos blogs para que tus artículos sean enviados automaticamente a blogger o a del.icio.us  
  
La dirección de la imagen debe estar en tu blog blogger no permite hotlinking (usar las imagenes de mi blog en el tuyo) esto debes ponerlo en tu pantilla de blogger en el lugar correcto para que aparezca en cada anotacion ![^\_^](/foros/images/smiles/icon_miau.gif)  
  
Para que aparezca abajo de la anotacion coloca un <br> despues de <$BlogItemBody$> y luego el codigo de arriba.  
  

**Código :**

```
<a href="http://del.icio.us/post?v=2&url=<$BlogItemPermalinkURL$>">
<img src="http://photos1.blogger.com/blogger/5978/723/1600/delicious.gif" title="del.icio.us" > Del.icio.us</a>

<a href="http://meneame.net/submit.php?url=<$BlogItemPermalinkURL$>">
<img src="http://photos1.blogger.com/blogger/5978/723/1600/meneame.png" title="meneame" > Meneame</a>
```

  
  
Para quienes no tengan las images es facil redimencionar pero por si acaso aqui estan:  
  
![](http://i94.photobucket.com/albums/l93/drakedalfa/delicious.gif) ![](http://i94.photobucket.com/albums/l93/drakedalfa/meneame.gif)  
  
En blogger <$BlogItemPermalinkURL$> se sustituira por la url de la anotacion / post en tu blog.