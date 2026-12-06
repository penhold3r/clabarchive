---
title: "Mascara en Flash 8 con degradado (filtro desenfocar)"
author: equinoxz28
date: 2006-07-19
category: flash-basico
categoryName: "Flash Básico"
views: 239777
originalUrl: https://www.cristalab.com/tutoriales/mascara-en-flash-8-con-degradado-filtro-desenfocar-c176l/
---

Esto solo funciona con **Flash 8**, porque usamos el **filtro desenfocar** para lograr el efecto, empecemos con la acción.

Empezamos importando al escenario nuestra imagen de fondo.

![Imagen de fondo](/images/tutos/mascara/imagen-fondo.jpg)

Seguidamente la convertiremos en un **Movie Clip** y le pondremos como nombre de instancia **imagen\_mc**.

![](/images/tutos/mascara/prop.png)

Para tener un mejor orden dentro de nuestra película nombraremos a este layer como **imagen**.

Creamos un nuevo layer dandole el nombre de **mascara**, nuestra línea de tiempo debería estar así.

![](/images/tutos/mascara/lt.png)

En nuestro **layer mascara** crearemos un ovalo que luego convertiremos en un **Movie Clip** (este ovalo será nuestra mascara).

![](/images/tutos/mascara/mascra.jpg)

A este **Movie Clip** le pondremos **mask\_mc** como nombre de instancia.

![](/images/tutos/mascara/prop_mask.png)

Luego le aplicaremos **el filtro desenfocar** con un **valor de 100 en X y Y**, con **calidad ALTA**.

![](/images/tutos/mascara/filtro.png)

Deberíamos tener en nuestro escenario algo como esto.

![](/images/tutos/mascara/mask-y-imagen.jpg)

Creamos un nuevo layer y le pondremos el nombre de **script** y le colocaremos dentro el siguiente código:  
_imagen\_mc.setMask(mask\_mc);  
_Esto quiere decir que a la imagen de fondo **(imagen\_mc)** le agregaremos una mascara **(setMask)** que es nuestro objeto **(mask\_mc)**.

Y deberíamos tener algo como esto.

![](/images/tutos/mascara/script.jpg)

Probamos nuestra película con (ctrl+enter) y tendremos esto.

![](/images/tutos/mascara/player.jpg)

Nuestra mascara funciona pero no tiene el alpha o degradado que es lo que queremos conseguir, entonces para solucionar el problema, lo único que debemos hacer es esto.

Seleccionamos nuestra **imagen (imagen\_mc)** y le daremos clic a la opción **utilizar caché de mapa bits en tiempo de ejecución**. que se encuentra en el panel de **Propiedades**

Y deberíamos ver lo siguiente.

![](/images/tutos/mascara/cache-de-mapa-bits.jpg)

Probamos nuestra película con (ctrl+enter) y tendremos:

![](/images/tutos/mascara/player-con-transparencia.jpg)

Y ¡listo!........................ Para este ejemplo le agrege una animación simple para ver mejor el resultado.

  

[Descargar Archivo](/files/ejemplos/mascara/mascara-con-alpha.zip)