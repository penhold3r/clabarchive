---
title: "Menu de navegación con selección en Flash"
author: frenadoll
date: 2006-04-11
category: flash-basico
categoryName: "Flash Básico"
views: 128484
originalUrl: https://www.cristalab.com/tutoriales/menu-de-navegacion-con-seleccion-en-flash-c170l/
---

En primer lugar renombramos la primera capa como _“acciones”_. En el primer fotograma de ésta abrimos el panel acciones y escribimos:

```
var menuactivo:String;
```

Esta será la variable donde guardaremos el nombre de instancia del botón inactivo actual.

Ahora creamos otra capa debajo y en ella creamos un recuadro de 90x25, pulsamos F8 para convertir en Símbolo y lo guardamos como _“hit”_ y tipo _“botón”_. Entramos en él y arrastramos el recuadro al frame de _“Zona activa”_, es decir, el último. De esta forma obtendremos nuestro botón invisible.

![Botón invisible](/images/tutos/flash_menu/img1.gif)

El paso siguiente es crear los botones de nuestro menú. Empezamos escribiendo un texto cualquiera en el Stage, por ejemplo _“Elemento 1”_, luego hacemos lo mismo que en el paso anterior, F8 y guardamos como _“Elemento 1”_ tipo _“Movie Clip”_.

A continuación editamos nuestro nuevo movie clip. Duplicamos el frame, y en este segundo cambiamos de color el texto, por ejemplo a rojo. A continuación creamos una capa por encima donde colocaremos el botón _“hit”_ pero ojo! Solo debe ocupar un fotograma. Y por último creamos otra capa más llamada acciones donde pondremos un _stop();_

Debería quedar de esta forma:

![Estados del botón](/images/tutos/flash_menu/img2.gif)

Ahora seleccionamos el botón _“hit”_ y en su panel de acciones escribimos (explicación en código comentado):

```
on (press) {
 // devolvemos el elemento actual al estado normal
 _parent[_parent.menuactivo].gotoAndStop(1);
 // ahora pasará a  ser el nombre de instancia de este MC
 _parent.menuactivo = this._name;
 // llevamos este elemento al estado clicado, en este caso el frame 2, en el que no
 // tenemos hit y por tanto quedará anulado como botón
 this.gotoAndStop(2);
 // a partir de aquí se colocan el resto de
 // acciones como loadMovie, llamada a funciones etc...
 // en este ejemplo muestro la variable en el campo de texto que situaré en el Stage
 _parent.debug_txt.text = _parent.menuactivo;
}
```

Ya solo nos queda ir al Stage y duplicar algunas veces el Movie clip _“Elemento 1”_, es decir, copiar y pegar, después botón derecho y renombramos a _“Elemento 2”_ y así sucesivamente, según el número de elemento que queramos:

![Botones finales](/images/tutos/flash_menu/img3.gif)

**Nota:** Tenemos la opción de asignar un nombre de instancia a cada elemento pero si no necesitas que el botón se active desde otro sitio, como una movie externa, no hace falta ponerlo.

Ejecutamos nuestra película.

  

Esta es la forma más fácil de hacerlo pero podemos combinarlo con más cosas como el tutorial sobre [Botón con fade-in y fade-out animado](https://www.cristalab.com/tutoriales/123/boton-con-fade-in-y-fade-out-animado). Toda la experimentación ya es cosa suya.

[Descargar Archivo](/files/ejemplos/flash_menu/menu_clicado.fla)