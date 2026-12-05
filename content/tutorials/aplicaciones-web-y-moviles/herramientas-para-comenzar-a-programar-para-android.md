---
title: "Herramientas para comenzar a programar para Android"
author: virtualblog1
date: 2012-05-13
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 73897
originalUrl: https://www.cristalab.com/tutoriales/herramientas-para-comenzar-a-programar-para-android-c105668l/
---

¿Quieres empezar a desarrollar para dispositivos [Android](https://www.cristalab.com/tags/android/)?, si es así, estás en el lugar correcto, en este [tutorial](https://www.cristalab.com/tutoriales/) veremos las herramientas necesarias para empezar a crear aplicaciones en [java](https://www.cristalab.com/tags/java/) para este famoso sistema operativo, y pues, no está de más darnos una idea de cómo funciona esta plataforma haciendo el típico “hola mundo” ![;)](/foros/images/smiles/icon_wink.gif)  
  

![](http://l4c.me/uploads/android-1336876861_full550.png)

  
  

## Manos a la obra con Java y [Eclipse](https://www.cristalab.com/tags/eclipse/)

  
Como cualquier otro lenguaje de programación vamos a necesitar un editor de texto, nosotros vamos a utilizar:  
  

### Eclipse

Es un entorno de desarrollo integrado de código abierto multiplataforma para crear aplicaciones. Eclipse es usado como la principal herramienta de desarrollo para java, pero también podemos instalar plugins para otros lenguajes.  
  
Para utilizar java vas a necesitar el Java Development Kit (JDK) que lo puedes conseguir desde [esta página](http://www.oracle.com/technetwork/java/javase/downloads/index.html).  
  
¿Pero donde está nuestro IDE? Para descargar eclipse dirígete a su [página oficial](http://www.eclipse.org/downloads/).  
  
Una vez hecho esto ya tenemos lo necesario para empezar a trabajar con java, pero no para Android, ¿entonces qué debemos hacer?  
  

## ¿Qué necesitamos para trabajar con Android?

  
Lo que vamos a hacer es dirigirnos hacia la página de [Android developer](https://developer.android.com/index.html), cuando estés dentro de ella haz click en la opción **SDK**, vas a encontrar un cuadro como este:  
  

![](http://l4c.me/uploads/cuadro-1-1336877205_full550.png)

  
  
Podemos descargar una versión para [Mac OS X](https://www.cristalab.com/tags/mac_os_x/) y para [Linux](https://www.cristalab.com/tags/linux/), en la sección se [Window](https://www.cristalab.com/tags/windows/)s hay dos: uno en formato .zip y otra en .exe. Para que se nos haga más fácil seleccionemos el que nos recomienda la misma página (exe) además así no tendremos que descomprimirlo. Si tienes problemas con la instalación [puedes leer esta buena guía](https://developer.android.com/sdk/installing.html): (está en inglés, qué bueno que contamos con google translate). ![:P](/foros/images/smiles/icon_razz.gif)  
Una vez descargado e instalado debe quedarnos lo siguiente:  
  

![](http://l4c.me/uploads/archivos-1336877417_full550.png)

  
  
**AVD Manager:** aquí se encuentran las maquinas virtuales que nos permitirán ver la aplicación en funcionamiento, mas adelante estaremos utilizando esta herramienta.  
  
**SDK Manager:** aquí se encuentran todas las herramientas ya instaladas y las que no hemos instalado, cada carpeta es una versión de Android. Dentro de ellas se encuentra el SDK que es básicamente el elemento que necesitamos para programar.  
  

## Plugin ADT para eclipse

  
Un [Plugin](https://www.cristalab.com/tags/plugins/) es un complemento que añade función nueva y generalmente muy específica. Esta aplicación adicional es ejecutada por la aplicación principal.  
  
Sin salirnos de la página “android developer” vamos a seleccionar el ADT 18.0.0 (es un plugin para el IDE de Eclipse que está diseñado para darle un ambiente potente e integrado) en el menú izquierdo de la página:  
  

![](http://l4c.me/uploads/sin-titulo-78-1336877591_full550.png)

  
  
Luego se nos mostrarán las instrucciones para añadirlo en eclipse, en una parte de la página vamos a encontrar la siguiente dirección: [http://dl-ssl.google.com/android/eclipse/](https://dl-ssl.google.com/android/eclipse/)  
  
Copiemos la dirección y ejecutemos eclipse y dirijámonos a help > install new software  
  

![](http://l4c.me/uploads/menu-5-1336877686_full550.png)

  
  
Y pegamos la dirección en **work with**, luego seleccionamos “add”, se nos abre una ventana pidiéndonos el nombre que le pondremos al plugin en mi caso yo escribí simplemente “ADT plugin”:  
  

![](http://l4c.me/uploads/instalar-1336877764_full550.png)

  
  
Hacemos click en ok y Eclipse estará verificando y llamando a la dirección que le hemos indicado. Todos los elementos que aparecerán luego deben estar seleccionados (select all); damos click en next > next > aceptamos las condiciones de uso > finish. Eclipse se va a reiniciar y nos aparecerá una ventana como esta:  
  

![](http://l4c.me/uploads/image12-1336877847_full550.png)

  
  
Nos vamos a la opción **use existing SDKs** y ubicamos la ruta donde se instaló, de lo contrario usamos install new SDK y marcamos la segunda casilla. Terminamos el proceso y listo!!  
  

## Crear un dispositivo virtual

  
Es algo parecido a usar virtualBox. En eclipse ahora van a aparecer dos iconos en el menú:

![](http://l4c.me/fullsize/iconos-1336877913.png)

  
  
El primero es el AVD manager y el segundo es SDK manager, escojamos el segundo para crear una máquina virtual > click en new. Luego nos aparecerán las características del dispositivo:  

*   **Name**: escribimos el nombre  
    
*   **Target**: elegimos la versión que vamos a usar ej: 2.1  
    
*   **SD card**: elegimos la cantidad de espacio que ocupa, podemos poner 1GIB  
    
*   **Hardware**: si damos click en new podemos añadirle soporte para funcionamientos como: acelerometrer, soporte para touch-screen, e.t.c  
    

  
Para finalizar click en **create AVD**, si queremos ver en funcionamiento la máquina virtual, click en start:  
  

![](http://l4c.me/uploads/emulador-1336878184_full550.png)

  
  
Ahora, ya podemos empezar a programar y crear un nuevo proyecto android.  
  

## Crear un "Hola mundo" en Android

  
Antes de empezar vamos a tener una serie de carpetas y me gustaría señalar algunas de ellas  
  

*   **SRC**: Aquí se encuentra podría decirse nuestra hoja PRINCIPAL del proyecto en java.  
    Dentro de la carpeta res esta la carpeta layout donde se encuentra nuestro main.xml  
    
*   **XML**: es un lenguaje basado en etiquetas, al cual yo llamaría hermano de html porque lo que hace es crear la parte estructural de (en este caso) componentes para android, ej: los botones, campos de texto, imágenes e.t.c. En main.xml tenemos dos vistas disponibles la forma gráfica y la forma de código.  
    

  
  

![](http://l4c.me/uploads/ver-1336878378_full550.png)

  
  
Si lo modificamos en la manera gráfica, automáticamente se genera el código xml, haciéndonos la vida más fácil ![XD](/foros/images/smiles/icon_lol.gif).  

*   **Strings.xml:** por defecto si ejecutamos la máquina virtual con nuestro proyecto veremos un texto que dice Hello World, EjemploActivity! Pero si nos vamos a src, donde está la hoja principal de java en ninguna parte está escrito esto, pero sucede que en strings.xml hay una línea así:  
    

  

**Código :**

```
<string name="hello">Hello World, EjemploActivity!</string>
```

  
Ha, con que de ahí sale!! En java lo único que se hace es un llamado a ese contenido con:  

**Código :**

```
setContentView(R.layout.main);
```

  
Además, también podemos modificar el texto de un botón llamándolo a través de su nombre.  
Para crear nuestro propio hola mundo desde java importemos:  

**Código :**

```
import android.widget.TextView;
```

  
Para llamar a TextView, y escribamos:  

**Código :**

```
TextView variable = new TextView(this);
variable.setText("Hola Mundo");
setContentView(variable);
```

  
Fácil, creamos un texto visual (que llamamos variable), luego le añadimos el método setText y por último escribimos que se coloque en pantalla el contenido visual de “texto”.  
  
Espero que este tutorial te haya servido, no olvides dejar tus comentarios.