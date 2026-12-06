---
title: "Como incluir videos de YouTube en tu SWF de Flash"
author: _CONEJO
date: 2006-06-03
category: flash-basico
categoryName: "Flash Básico"
views: 211922
originalUrl: https://www.cristalab.com/tutoriales/como-incluir-videos-de-youtube-en-tu-swf-de-flash-c24093l/
---

A todos nos mola YouTube, cuantas horas de diversión nos proporciona. Pero cuando queremos introducir un video (con su player y todo) dentro de nuestra web en Flash, empiezan a fallar las cosas. El contenido se descuadra un poco, y si además la película tiene tamaños relativos (100% por ejemplo) y utilizais JS para cambiarle el tamaño, mejor ni hablar del destrozo que ocasiona.  
  
Todo es debido a que posiblemente el player del YouTube tenga una alineación diferente a la que usas en tu web.  
  
**Nota: si no tienes problemas PERFECTO. Pero si usas Stage.align="XX"; y te dá error sigue estos pasos**  
  
YouTube nos dice que para insertar los vídeos en nuestro HTML utilicemos  

**Código :**

```
<object width="425" height="350"><param name="movie" value="http://www.youtube.com/v/pTVfuiw9-P4"></param><embed src="http://www.youtube.com/v/pTVfuiw9-P4" type="application/x-shockwave-flash" width="425" height="350"></embed></object>
```

  
  
Si intentamos hacer un  

**Código :**

```
contenedor.loadMovie("http://www.youtube.com/v/pTVfuiw9-P4");
```

  
  
Nos apareceran los errores que antes hemos comentado.Para solucionarlo tenemos que pasarle un parámetro, "noscale" (no confundir con el de Flash, este no es más que una variable), da igual su valor mientras lo definamos. Pero... ¿Cómo? Busquemos el archivo .SWF que se encarga de ver los vídeos  
Si ponemos  

http://www.youtube.com/v/pTVfuiw9-P4

en la barra de direcciones del navegador, nos llevará a algo como esto  

http://www.youtube.com/p.swf?video\_id=pTVfuiw9-P4&eurl=&iurl=http%3A//sjl-static8.sjl.youtube.com/vi/pTVfuiw9-P4/2.jpg&t=OEgsToPDskI5Uo\_2el\_t2YBt5NV0RyBb

  
  
Lo tenemos! solo tenemos que introducir el noscale de esta forma  

http://www.youtube.com/p.swf?**noscale=true&**video\_id=pTVfuiw9-P4&eurl=&iurl=http%3A//sjl-static8.sjl.youtube.com/vi/pTVfuiw9-P4/2.jpg&t=OEgsToPDskI5Uo\_2el\_t2YBt5NV0RyBb

  
  
también pueden probar con  

**Código :**

```
http://www.youtube.com/watch_video?v=pTVfuiw9-P4&noscale=true
```

  
  
Y listo, ya no se descuadrará nuestra web en Flash! La parte mala es que tenemos un churro impresionante de url, mala sobre todo si queremos que el usuario final sea capaz de meterlo en un blog o sistema de noticias. Aún así, espero que os sirva