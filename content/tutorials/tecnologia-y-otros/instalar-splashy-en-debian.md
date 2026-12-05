---
title: "Instalar Splashy en Debian"
author: elav
date: 2008-04-23
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 19064
originalUrl: https://www.cristalab.com/tutoriales/instalar-splashy-en-debian-c55338l/
---

Splashy es una aplicación que sustituye al BootSplash en [Linux](https://www.cristalab.com/tips/tags/linux). La función principal de Splashy es mostrar una barra de progreso en vez del texto que normalmente se muestra en Debian y otras distribuciones de [Linux](https://www.cristalab.com/tips/tags/linux) y hacerlo al estilo de Ubuntu ( por ejemplo ). Para instalarlo debemos seguir estos sencillos pasos.  
  
Primero que nada, debo aclarar que uso **Debian Lenny ( _o testing_ )** y por tanto ya Splashy se encuentra en mi repositorio. De todos modos usted puede descargarlo desde [esta web](http://alioth.debian.org/frs/?group_id=30657) o simplemente agregando a **/etc/apt/source.list.d** esta línea:  
  

**Código :**

```
deb splashy.alioth.debian.org/debian/ unstable main
```

  
  
Si usted bajó el paquete en .deb o en .rpm puede instalarlo ejecutando:  
  

**Código :**

```
dpkg -i splashy*.deb splashy-themes*.deb ( en el caso del .deb )

rpm -Uhv splashy*.rpm splashy-themes*.rpm ( en el caso del .rpm )
```

  
  
  
Pues bien, una vez descargado ejecutamos desde una consola:  
  

**Código :**

```
# apt-get update
# apt-get install splashy
```

  
  
Luego de todo esto debemos de modificar el gestor de arranque que estemos usando, me voy a referir a grub porque es el que yo uso, debemos editar el menu.lst si trabajas con Grub, o lilo.conf si utilizamos LiLo. Cuando lo hayamos editado buscamos una línea que diga:  
  

**Código :**

```
# kopt=root=/dev/hda1 ro ( o donde tengan montada la raíz )
```

  
  
Es muy importante dejar la línea como si fuese un comentario. Una vez que localizamos esa línea al final de ella tenemos que colocar **vga=791**. La línea debe quedar más o menos así:  
  

**Código :**

```
# kopt=root=/dev/hda5 ro vga=791
```

  
  
**Muy importante:** No quitar el #, o sea, dejar la línea como un comentario…  
  
Ahora sólo queda hacer **update-grub** y todo queda listo.  
  
**Importante:**  
\- Debemos asegurarnos que cuando instalemos el Splashy se instale por dependencias el paquete **libdirectfb-0.9-20** en caso de lo contrario lo instalamos nosotros mismo.  
  
**Personalización:**  
  
Si queremos cambiar la imagen solo tenemos que ir a:  
  

**Código :**

```
/etc/splashy/themes/default/
```

  
  
y poner la imagen que queramos reemplazando background.jpg. También podemos configurar el tamaño de la barra de progreso, los colores y demás con un archivo llamado **config.xml.**