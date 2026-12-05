---
title: "Montar, Escribir y Leer particiones NTFS desde Ubuntu"
author: Soundwave
date: 2006-08-03
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 220862
originalUrl: https://www.cristalab.com/tutoriales/montar-escribir-y-leer-particiones-ntfs-desde-ubuntu-c26881l/
---

Esta es una forma óptima y eficaz de escribir y leer en NTFS, digo óptima porque no me ha causado problemas, y me ha funcionado bastante bien...  
Primero debemos descargar e instalar las últimas versiones de [**fuse**](http://fuse.sourceforge.net/) y [**ntfs-3g**](http://sourceforge.net/mailarchive/forum.php?thread_id=23836054&forum_id=2697). Estos archivos ya descargados debemos instalarlos via consola, ya que no hay archivos .deb para ser descargados e instalados por Synaptic, pero es sumamente fácil, asi que a echarle ganas... ![:D](/foros/images/smiles/icon_sunrise.gif)  
Antes para poder compilar, debemos asegurarnos de que poseemos instalado el paquete build-essential y tambien es posible que se necesite el paquete kernel-headers.  
Ok, se abre consola y nos ubicamos en la carpeta que hemos descargado dichos archivos, escribimos para descomprimir:  

**Código :**

```
tar -xvf fuse-2.5.3.tar.gz
```

**Código :**

```
tar -xvf ntfs-3g-XXXXXXXX-XXXX.tgz
```

  
Una vez hecho esto, nos ubicamos dentro de la primera carpeta generada (la que corresponde a fuse) y escribimos:  

**Código :**

```
$ ./configure
$ make
$ sudo make install
```

y despues repetimos estas ultimas líneas pero en la segunda carpeta generada (ntfs-3g), ya que esta depende de la primera.  
Bien ya has compilado ![:D](/foros/images/smiles/icon_sunrise.gif)  
La primera linea revisa que todo esté ordenado y configura las rutas de acceso para compilar el módulo, la segunda línea es la que compila (“make”), y la tercera línea instala el paquete.  
Y ahora a montar de la siguiente manera:  

**Código :**

```
$ sudo mount -t ntfs-3g /dev/hda1 /media/windows
```

  
y para que se monte automaticamente al reiniciar, editar con gedit el archivo /etc/fstab  

**Código :**

```
sudo gedit /etc/fstab
```

y agregamos la línea:  

**Código :**

```
/dev/hda1       /media/windows     ntfs-3g    defaults,nls=utf8,umask=007,gid=46 0       1
```

  
  
**SOLO SI NO LES FUNCIONA chequen lo siguiente:**  
Comprobar en consola que el modulo de fuse se ha cargado para poder montar la particion, de la siguiente manera:  
  

**Código :**

```
sudo modprobe fuse
```

en caso de no mostrar ningún error, debemos editar con gedit el archivo /etc/modules:  

**Código :**

```
sudo gedit /etc/modules
```

y agregamos una linea que diga:

**Código :**

```
fuse
```

  
  
y listo ![^^](/foros/images/smiles/icon_miau.gif) ya podemos escribir en la porfiada partición NTFS