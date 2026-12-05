---
title: "Instalar nodeJS y paquetes en Linux y Windows"
author: nax_hh
date: 2012-03-07
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 28462
originalUrl: https://www.cristalab.com/tutoriales/instalar-nodejs-y-paquetes-en-linux-y-windows-c104363l/
---

Existen un par de artículos sobre cómo instalar [nodeJS](https://www.cristalab.com/tags/node.js/) y también sobre cómo instalar paquetes para nodeJS. Entonces, ¿por qué no juntarlos todos en uno?  
  

## Instalar nodeJS

  

![](http://l4c.me/fullsize/nodejs-1331208992.png)

  
  

### [Windows](https://www.cristalab.com/tags/windows/)

  
En la versión 0.6.12 nodeJS provee un paquete MSI para instalar nodeJS en Windows. Así que instalarlo simplemente consistirá en ir a la sección de descargas de nodejs.org y bajarnos el instalador. Cuando tengamos el instalador lo ejecutamos y nos saldrá esta pantalla:  
  

![](http://l4c.me/fullsize/nodejs-install-1331208606.png)

  
  
Presionamos en siguiente y empezará la instalación. (Puede que tome un par de minutos, pero por lo general es bastante rápida)  
  

![](http://l4c.me/fullsize/install-nodejs-2-1331208789.png)

  
  
Una vez que termine este proceso ya solo nos queda dar en finalizar y disfrutar nuestro servidor de nodeJS ![:D](/foros/images/smiles/icon_sunrise.gif)  
  
  

### [Linux](https://www.cristalab.com/tags/linux/)

  
Para instalar nodeJS en Linux podemos descargar el código fuente de nodejs y compilarlo o descargarlo desde github. En nuestro caso realizaremos la segunda opción.  
  
Pero, ¿**Qué pasa si no tengo git**?  
No es muy difícil instalar git, pero si no quieres hacerlo, siempre puedes descargar el código fuente y saltar hasta la sección "Instalación del paquete".  
  

#### Bajar el código vía GIT

  
Primero abrimos una terminal y escribimos el siguiente comando:  

**Código :**

```
$ git clone git://github.com/joyent/node.git
```

  

![](http://l4c.me/fullsize/nodejs-linux-1331209819.PNG)

  
Esto creará una carpeta llamada node. Entramos en la carpeta y ejecutamos esta lista de comandos:  

**Código :**

```
$git fetch --all
$ git tag
```

  
  

![](http://l4c.me/fullsize/nodejs-linux-1-1331209840.PNG)

  
  
Al hacer git tag, podemos ver todos los tags (versiones) que existen de nodeJS. La última versión (ahora mismo) es la 0.7.5 pero yo descargaré la 0.6.12 ya que es la estable.  
  

**Código :**

```
$ git checkout
$ git checkout v0.6.12
```

  
  
La última línea se debe actualizar según la última versión de nodeJS.  
  

![](http://l4c.me/fullsize/nodejs-linux-2-1331209849.PNG)

  
  
Una vez hecho estos pasos ya tenemos el código fuente de la versión 0.6.12  
  

#### Instalación del paquete

  
Lo primero que vamos a hacer es crear el fichero de configuración.  

**Código :**

```
$ ./configure
```

  

![](http://l4c.me/fullsize/nodejs-linux-3-1331209868.PNG)

  
  
En mi servidor no se está utilizando ssl, por lo que no está instalado así que la configuración me avisa de que necesito instalar SSL. Como no me interesa utilizar SSL (porque es un servidor de pruebas) le paso el parámetro _\--without-ssl_.  
  

![](http://l4c.me/fullsize/nodejs-linux-4-1331209878.PNG)

  
  
De esta forma le indico que no quiero que utilice conexiones vía _SSL_ (_SSH_ o _HTTPS_).  

para utilizar npm (ver más abajo) hace falta tener node con soporte SSL

  
  
El siguiente paso es crear el ejecutable. Al ejecutar la sentencia _make_ nos aparecerá un montón de texto en pantalla. No le hagáis demasiado caso, ya que es el _debug_ por si falla la instalación ver qué paquete en concreto es el que falla.  

**Código :**

```
$ mkdir -p out/default
$ make
```

  
  
Si al acabar el make obtenéis un mensaje de error sobre zlib es porque debéis instalar el paquete zlib-devel:  
  

**Código :**

```
//en mi CentOS
 $  yum install zlib-devel
 //o en un debian
 $ apt-get install zlib-devel
```

  
  
Una vez instalado el paquete ejecutad los siguientes comandos para re-hacer el config:  

**Código :**

```
$ make distclean
$ ./configure
$ make
```

  
  
Si ahora no nos ha dado ningún problema ¡ya podemos ejecutar el instalador!  
  

**Código :**

```
$ make install
```

  
  

![](http://l4c.me/uploads/nodejs-linux-5-1331210502_full550.PNG)

  
  
¡Y eso es todo! deberíais estar ya disfrutando de nodeJS en vuestro Linux  
  

## Instalar paquetes

  
Los paquetes son pequeños frameworks para trabajar con nodeJS. Algunos códigos que bajemos de otros programadores pueden requerir ciertos paquetes y es importante saber cómo instalarlos.  
  

### Node Packet Manager

  
Node Packet Manager aka npm será nuestra herramienta para instalar paquetes para node. El uso es sencillo. En una consola debemos ejecutar el siguiente comando:  
  

**Código :**

```
$ npm install -g <paquete>
```

  
Donde <paquete> se refiere al nombre del paquete que vamos a instalar (ej: Express, jade...)  
  

![](http://l4c.me/uploads/npm-1331210884_full550.PNG)

  
  
El **-g** es para instalar los paquetes de forma global y se recomienda su uso.  
  

## Parámetros de nodeJS

  
Para finalizar, hay un par de cosas que deberíamos saber sobre los parámetros que acepta nodeJS.  
  

### ¿Qué versión de node tengo?

  
Una vez que hemos instalado nodeJS la mejor forma de comprobar que todo funciona correctamente es preguntar a node por la versión que tenemos instalada.  
  

**Código :**

```
$ node -v
```

  
  

![](http://l4c.me/fullsize/node-v-1331210872.PNG)

  
  

### ¿Cómo ejecuto programas?

  
Esta es la más crítica de todas:  
  

**Código :**

```
$ node programa.js
```

  
  

![](http://l4c.me/uploads/run-run-nodejs-1331211072_full550.PNG)