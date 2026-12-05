---
title: "Movimiento de sprites tipo RPG en Flash"
author: eveevans
date: 2007-01-27
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 114096
originalUrl: https://www.cristalab.com/tutoriales/movimiento-de-sprites-tipo-rpg-en-flash-c212l/
---

En este tutorial nos referiremos a la programación de videojuegos en Flash, específicamente al género RPG.

Lo que vamos a hacer aquí es conseguir que un personaje se pueda mover dependiendo si se ha apretado en el teclado: derecha , izquierda, arriba , abajo..., y que camine en esa dirección si mantenemos presionada la correspondiente flecha del teclado.

     Da click sobre el personaje a la derecha y usa flechas del teclado

Cómo el proyecto que tengo pensado es grande entonces involucraría demasiado tiempo el desarrollo de personajes. Así que voy a usar plantillas que ya están (y se siguen haciendo) para RPG MAKER XP, un excelente programa por cierto.

Esta es la plantilla:

![](/images/tutos/sprites/hp01.png)

Esta plantilla tiene un tamaño de 192x256 pixels. Lo único que hemos cambiado es el fondo para que sea transparente.

Lo _importamos_ en Flash, en el primer fotograma, lo _convertimos_ en MC y lo _instanciamos_ como "**sprite**"

En las **Actions** de ese fotograma le colocamos esta linea de código para que importe el archivo denominado **[movimientos.as](/files/ejemplos/sprites/movimientos.as)** que contiene el código que necesitamos para el movimiento.

 _#include "movimientos.as"_

![](/images/tutos/sprites/cap1.JPG)

Luego creamos una nueva capa (Layer) la hacemos del tipo máscara (Mask). Ahí dibujamos un rectángulo de dimensiones 48x64 pixeles, siempre en la esquina superior izquierda. _Crt+Enter_ > Y listo.

Hasta aquí para los que solo quieren COPIAR Y PEGAR.

A continuación la explicación de como funciona todo esto  y el archivo \*.as

Primero: El archivo que contiene las funciones para tratar la imagen.

Creas en el Bloq de notas  el archivo **movimientos.as**  o lo editas en _Flash> new > ActionScript File_

Ahora le colocas el siguiente script:

```
/*
Version:     RPG Engine version 0.1
Author:     Erick Vanegas
E-mail:  [email protected]
Fecha:  16/10/06
*/
var teclado:Object = new Object();
var mov;
var isrunning:Boolean = false;
var dir;
var sprite:Object;
trace(sprite);
teclado.onKeyDown = function() {
    if (Key.isDown(Key.UP)) {
        correrrun(4);
    } else if (Key.isDown(Key.LEFT)) {
        correrrun(2);
    } else if (Key.isDown(Key.RIGHT)) {
        correrrun(3);
    } else if (Key.isDown(Key.DOWN)) {
        correrrun(1);
    } else {
        detenerrun();
    }
};
Key.addListener(teclado);
//Limpiar Hilo 
var detenerrun = function () {
    isrunning = false;
    clearInterval(mov);
};
//hacer dir=algo => hacer un hilo que lleve la direccion
var correrrun = function (apuntadir:Number) {
    dir = apuntadir;
    if (!isrunning) {
        mov = setInterval(ct, 100);
    }
};
//hacer sprite se mueva 1234-234-34-4-1234                  
var correr = function () {
    if (sprite._x>0-sprite._width*(3/4)) {
        sprite._x -= 48;
    } else {
        sprite._x = 0;
    }
};
//hacer sprite vuelva a posicion inicial
var dejardecorrer = function () {
    isrunning = false;
    sprite._x = 0;
    clearInterval(mov);
};
var ct = function () {
    isrunning = true;
    //corriendo hacia abajo
    if (dir == 1) {
        sprite._y = 0;
        if (Key.isDown(Key.DOWN)) {
            correr();
        } else {
            dejardecorrer();
        }
    }
    //corriendo hacia izquierda 
    if (dir == 2) {
        sprite._y = -64;
        if (Key.isDown(Key.LEFT)) {
            correr();
        } else {
            dejardecorrer();
        }
    }
    //corriendo hacia derecha 
    if (dir == 3) {
        sprite._y = -128;
        if (Key.isDown(Key.RIGHT)) {
            correr();
        } else {
            dejardecorrer();
        }
    }
    //corriendo hacia arriba 
    if (dir == 4) {
        sprite._y = -192;
        if (Key.isDown(Key.UP)) {
            correr();
        } else {
            dejardecorrer();
        }
    }
};
```

_**var teclado:Object=new Object();    //** un objeto donde se registrará las teclas presionadas**var mov;**_                                            _**//** donde guardare un hilo > luego explico**var isrunning:Boolean=false;**_        _**//** booleno que dirá si la chara (el dibujo) se esta mov**  
var dir;                                            //**dirección, arriba=1;izquierda:2,abajo=3**...  
var sprite:Object;                           //** esta se encarga de recibir el dibujo (recoredemos que este as es externo)_

**simplemente declaro las variables a usar.**

Luego defino todas las funciones que va a tener "teclado"

_**teclado.onKeyDown= function()**_**_{_**

_**if(Key.isDown(Key.UP))**    //si esta presionada la tecla UP <<flash la conoce como la direccional Up    **{  
    correrrun(4);                    //**llamo a la funcion correrun() con el parametro 4, es decir con direccion 4    **}**_

    _//y asi el resto de los botones LEFT,RIGHT,DOWN_

**_}_**

estos métodos son llamados por que se le agregó un **Lístener** al teclado **"KEY"**

_**Key.addListener(teclado);**_

**¿¿ Pero que hace la función correrun() ??**

_**var correrrun=function(apuntadir:Number)  
{  
dir=apuntadir;  
if(!isrunning)  
mov=setInterval(ct,100);  
}**_

Esta Función recibe un número que va a ser la dirección, luego si la chara(dibujo) no esta en movimiento **(isrunnig == false)**; crea un hilo de la funcion **ct()** y la llama cada 100 milisegundos.

**La función ct():**

_**var ct=function()  
{  
    isrunning=true;  
  
    if(dir==1) //corriendo hacia abajo  
    {  
    sprite.\_y=0;  
        if(Key.isDown(Key.DOWN))  
        {  
        correr();  
        }  
       else  
        {  
        dejardecorrer();  
        }  
    }**_  

**_................_**

**_}_**

Esta función ( que es llamada cada 10 milisegundos)  hace que: > si la tecla, por ejemplo ABAJO, esta presionada (mantenida presionada): hace la variable "**isrunning"** verdadera, lo que indica que la imagen esta en movimiento. Luego pone la posición \_y dependiendo de la direccion a la que debe mirar la imagen. Si nos fijamos bien en la chara ( la imagen), cada linea horizontal describe un movimiento. Por ejemplo, toda la primer línea horizontal hace parecer que el personaje va corriendo hacia abajo.

![](/images/tutos/sprites/cap2.JPG)

entonces la posición _\_y_ para correr abajo es 0 debido es la primera _y_ la que va ir variando es su posición _x_, para hacer el efecto de movimiento. Entonces si la tecla esta presionada se manda a llamar a la función correr que se encarga de mover la posición _\_x_

_**var correr=function()**             //hacer sprite se mueva 1234-234-34-4-1234**  
{  
if(sprite.\_x>0-sprite.\_width\*(3/4))  
    sprite.\_x-=48;  
else  
    sprite.\_x=0;  
}**_

Es decir _\_x_ va aumentando en (3/4) del ancho de la imagen, porque son 4 tomas las que conforman el movimiento, pero cuando se alcanza la última, esta nos devuelve a la primera:

     Usar flechas del teclado

Aquí observamos internamente como se da todo.

_**var ct=function()  
{  
    isrunning=true;  
  
    if(dir==1) //corriendo hacia abajo  
    {  
    sprite.\_y=0;  
        if(Key.isDown(Key.DOWN))  
        {  
        correr();  
        }  
       else  
        {  
        dejardecorrer();  
        }  
    }**_  

**_....._**

**_}_**

El else de la función sucede cuando el boton correspondiente se deja de presionar , entonces llama a la funcion _dejardecorrer()_

_**var dejardecorrer=function() /**/hacer sprite vuelva a posicion inicial**  
{  
isrunning=false;  
sprite.\_x=0;  
clearInterval(mov);  
}**_

...haciendo que la chara regrese a su posición inicial. La variable _isrunning_ es puesta en _false_ indicando que no hay movimiento y destruyendo el hilo que originaba el movimiento. En fin con esto podremos crear un mundo de personajes elegibles, ya en el próximo tutorial pondré como hacer que personajes secundarios ( los que no controla el jugador) se puedan mover mediante rutinas, o aleatoriamente.

Lo mejor de todo es que existen infinidad de charas y algunas de muy alta calidad. Cabe destacar que para que esta funcione en el script debe tener el tamaño de 192x256 pixeles.

[Descargar Archivo](/files/ejemplos/sprites/movimientos.as)