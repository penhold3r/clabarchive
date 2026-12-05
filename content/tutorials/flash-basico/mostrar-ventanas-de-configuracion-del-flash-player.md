---
title: "Mostrar ventanas de configuración del Flash Player"
author: Distriker
date: 2010-01-16
category: flash-basico
categoryName: "Flash Básico"
views: 16189
originalUrl: https://www.cristalab.com/tutoriales/mostrar-ventanas-de-configuracion-del-flash-player-c83360l/
---

En este tip os mostraré como mostrarle al usuario las **ventanas de configuración del Flash Player** al usuario, por ejemplo, la que te pide permiso de cámara y micrófono.  
  
¿Qué os parece si empezamos?  

### Ventana de privacidad

  
La ventana de **privacidad** del Flash Player es la que te pide si el flash puede tener acceso a la cámara y al micrófono. Para esto, simplemente hay que usar esto:

**Código :**

```
System.showSettings (0) ;
```

  

**[Ejemplo](http://lab.net23.net/flash/system.showsettings/0.swf)**

  

### Ventana de almacenamiento local

  
La ventana de **almacenamiento** del Flash Player es con la que puedes designar la información que el Flash puede guardar en tu ordenador. Para esto, simplemente hay que usar esto:

**Código :**

```
System.showSettings (1) ;
```

  

**[Ejemplo](http://lab.net23.net/flash/system.showsettings/1.swf)**

  

### Ventana del micrófono

  
La ventana del **micrófono** del Flash Player es con la que puedes controlar el volumen de tu micrófono y el que usas. Para esto, simplemente hay que usar esto:

**Código :**

```
System.showSettings (2) ;
```

  

**[Ejemplo](http://lab.net23.net/flash/system.showsettings/2.swf)**

  

### Ventana de la cámara

  
La ventana de la **cámara** del Flash Player es con la que puedes seleccionar que cámara deseas usar en caso de petición. Para esto, simplemente hay que usar esto:

**Código :**

```
System.showSetting (3) ;
```

  

**[Ejemplo](http://lab.net23.net/flash/system.showsettings/3.swf)**

  

#### Comentarios

  
¿Os ha gustado el Tip? Si es así, no os preocupéis, intentaré seguir haciendo, pero si no os ha gustado agradecería que me dieseis el qué y el porqué para poder mejorarlo.  
  
Saludos, _Distriker_