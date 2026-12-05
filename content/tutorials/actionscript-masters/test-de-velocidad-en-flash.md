---
title: "Test de velocidad en Flash"
author: unknown
date: 2008-03-11
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 75758
originalUrl: https://www.cristalab.com/tutoriales/test-de-velocidad-en-flash-c240l/
---

Resultó que un cliente me pidió hacer un sistema donde los usuarios de su web pudieran ver su velocidad de conexión. Apenas lo termine me di cuenta que cuando estuve buscando por Internet todo relacionado con los “Speed Test” no encontré ningún tuto y por eso quise compartir con todos mi trabajo.

Vamos a dividir el [tutorial](https://www.cristalab.com/tutoriales/) en dos partes, la parte gráfica y la programación.

Lo primero que vamos a hacer es crear tres capas en [flash](https://www.cristalab.com/flash/) y cada capa crearle tres fotogramas claves vacíos, excepto la última capa que va a tener un solo fotograma.

![](/images/tutos/testVelocidad/imagen_1.png)  

En la última capa (en mi caso la capa _Fondo_) vamos a crear los gráficos para nuestro proyecto, yo hice algo así.

![](/images/tutos/testVelocidad/imagen_2.png)  

Una vez que tenemos lista la parte gráfica vamos a crear los objetos que van a _actuar_ en nuestro proyecto, para eso vamos a hacer dos botones: uno que diga **Empezar** y otro **Finalizar**.

Al botón **Empezar** lo colocamos en el primer fotograma de la segunda capa y el botón Finalizar en el último fotograma, también de la segunda capa (en mi caso la capa _Objetos_).

Luego en el último fotograma de la segunda capa vamos a poner un campo de texto dinámico al que le pondremos como nombre _velocidad_ y nos va a quedar algo como esto.

![](/images/tutos/testVelocidad/imagen_3.png)  

Y en nuestro primer fotograma nos tiene que quedar así.

![](/images/tutos/testVelocidad/imagen_4.png)  

Ahora pasamos a crear las barras de porcentajes, para eso vamos al fotograma 2 en la capa _Objetos_ y creamos una barra que tenga una animación desde el fotograma 1 al 100, en el primer y último fotograma le ponemos stop();

![](/images/tutos/testVelocidad/imagen_5.png)  

En el escenario nos tiene que quedar así.

![](/images/tutos/testVelocidad/imagen_6.png)  

A una de nuestras barras la llamamos _grafico_ y a otra _tester_.

Terminamos la primera parte ahora pasemos a la programación. A nuestro botón **Empezar** le agregamos este código.

```
on(release){
    gotoAndStop(2);
}
```

Y al botón **Finalizar** este.

```
on(release){
    gotoAndStop(1);
}
```

En nuestro primer fotograma de la capa _Acciones_ ponemos.

```
stop();
Stage.showMenu=false;
```

Pasemos al segundo fotograma (el mas complicado, pero no se asusten).

```
_global.Tiempo = new Date();
_global.Minutos = Tiempo.getMinutes();
_global.Segundos = Tiempo.getSeconds();
_global.Tiempo_Inicial = (Minutos*60)+Segundos;

var No_Cache:String;
No_Cache = "?nocaching="+random(65000);
Archivo = "archivo.ext";
Carga = new LoadVars();
Carga.load(Archivo+No_Cache);

function Obtencion_Tiempo() {
    _global.Tamaño_Archvio = Carga.getBytesTotal();
    _global.Total_Cargado = Carga.getBytesLoaded();
    _global.Porcentaje = Math.floor((Total_Cargado*100)/Tamaño_Archvio);
    if (I != 100) {
        _global.Tiempo2 = new Date();
        _global.Minutos2 = Tiempo2.getMinutes();
        _global.Segundos2 = Tiempo2.getSeconds();
        var Tiempo_Medio:Number = ((Minutos2*60)+Segundos2)-Tiempo_Inicial;
        var Velocidad_Media:Number = Math.round(((Total_Cargado/Tiempo_Medio)*9)/1024);
        Redondeo = (Velocidad_Media*100)/1500;
    }
    I = +1;
    tester.gotoAndStop(Redondeo);
    grafico.gotoAndStop(Porcentaje);
    if (Total_Cargado == Tamaño_Archvio) {
        clearInterval(Intervalo);
        play();
    }
}
```

Y en el último fotograma ponemos.

```
_global.Tiempo = new Date();
_global.Minutos = Tiempo.getMinutes();
_global.Segundos = Tiempo.getSeconds();
Tiempo_Obtencion = ((Minutos*60)+Segundos)-Tiempo_Inicial;
Velocidad_Coneccion = Math.round(((Tamaño_Archvio/Tiempo_Obtencion)*9)/1024);
velocidad.text=Velocidad_Coneccion;
stop();
```

Con eso está listo. Ahora si pruebas tu proyecto no va a funcionar porque todavía falta tan solo un paso más

Para poder realizar este paso lo que vamos a hacer es abrir el block de notas y crear un archivo que tenga como tamaño 2.5 Mb ¿cómo hacemos esto? Simple, sólo escribimos un caracter (yo elegí la letra "o") y lo repetimos 2.500.000 veces (GUUUUAU) para hacer esto recurrimos a Copy and Paste (Ctrl+C y Ctrl+V), los 2.500.000 caracteres equivalen a 2.500.000 bytes, o sea 2.5 Mb.

Lo guardamos como archivo.ext ¿Por qué .ext? porque se me ocurrió ponerle esa extensión XD (si deseas cambiarle de extensión no olvides de cambiarla también en el FLA).

Ahora sólo tenemos que subir los archivos a nuestro servidor y WALA!! Ya tenemos nuestro Test De Velocidad.

[Descargar Archivo](/files/ejemplos/testVelocidad/testVelocidad.zip)