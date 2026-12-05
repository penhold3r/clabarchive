---
title: "Datos del sistema en Flash con la clase Capabilities"
author: eldervaz
date: 2007-12-24
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 18005
originalUrl: https://www.cristalab.com/tutoriales/datos-del-sistema-en-flash-con-la-clase-capabilities-c50298l/
---

Cuando trabajamos en el desarrollo de aplicaciones web, móviles, etc, muchas veces nos enfrentamos a distintos sistemas operativos, navegadores, tipo de equipos, resoluciones, entre otras cosas. Hechos que por instantes nos rompe la cabeza intentando buscar soluciones. Si bien es cierto existen otras formas como hacer este trabajo, también podemos dejar esta pequeña labor a nuestro muy amado ActionScript 3.0.  
  
La Clase **Capabilities** nos permite obtener cierta información útil para el normal desarrollo de nuestro SWF, ya que nos da acceso a algunas propiedades que nos permitirán tomar decisiones.  
  
A continuación pondré las que considero relevantes pero sugiero ver la documentación al respecto:  
  
Mostraremos en un campo de texto dinámico la información.  

**Código :**

```
var dondeEstoy:String = Capabilities.playerType;
campo.text=dondeEstoy;
```

  
Dependiendo de donde ejecutemos el swf veremos mensajes distintos.  
Por ejemplo, si ejecutamos desde el mismo Flash, nos mostrará el mensaje: **External**  
  
  

![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/External.jpg)

  
  
En cambio, si ejecutamos desde el player de Flash, veremos: **StandAlone**  

  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/StandAlone.jpg)

  
  
Ahora, si vemos esto desde un navegador las cosas cambian un poco, porque en Firefox, Opera y Safari (pc) se aprecia **PlugIn** y en nuestro siempre distinto Internet Explorer vemos: **ActiveX** y esto sucede porque detecta el control mientras que los demás navegadores detectan el plug-in.  
  
  

  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/elder.jpg)

  
  
Esto nos da la posibilidad de poder identificar si estamos en Internet Explorer o en Firefox, por poner un ejemplo:  
  

**Código :**

```
var ete:String = Capabilities.playerType;
campo.text=Capabilities.playerType;

if (ete=="PlugIn") {
   campo.text = "Estas en Firefox, Opera o Safari";
} else {
   campo.text = "Estas en Internet Explorer";
}
```

  

  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/iEoFF.jpg)

  
  
Del mismo modo, podemos saber en qué sistema operativo estamos trabajando:  

**Código :**

```
campo.appendText("\n"+Capabilities.os);
```

  

  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/SO_win.jpg)  
  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/linux_.jpg)  
  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/SO_mac.jpg)

  
  
Y una de las cosas que siempre es útil saber, es sobre qué versión del player estamos trabajando:  

**Código :**

```
campo.appendText("\n"+System.capabilities.version);
```

  
  
Y terminando, podemos obtener el idioma del sistema operativo:  
  

**Código :**

```
campo.appendText("\nIdioma: "+Capabilities.language);
```

  
  

  
![](https://www.cristalab.com/images/tips/actionscript_3/capabilities/idioma.jpg)

  
  
Y así hay otros más que según su necesidad ya podrían investigar como por ejemplo:  
  

**Código :**

```
//resolución de ancho
trace(Capabilities.screenResolutionX);
//resolución de alto
trace(Capabilities.screenResolutionY);
//verificar si contamos con prestaciones de audio
trace(Capabilities.hasAudio);
```

  
  
Bueno, espero les sirva.