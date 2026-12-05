---
title: "Versión móvil de tu web en 3 pasos con Mobify"
author: LeonidasEsteban
date: 2011-09-24
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 24468
originalUrl: https://www.cristalab.com/tutoriales/version-movil-de-tu-web-en-3-pasos-con-mobify-c100865l/
---

Hola a todos, este es mi primer post espero guste.  
  
Ya sabemos todos que la **[web móvil](https://www.cristalab.com/tags/moviles/)** está ganando cada vez más terreno ya sea por tener una Tablet, Smartphone o cualquier otro dispositivo móvil existente y por existir, así que no debemos serle indiferente y si aún no hemos empezado a movilizar nuestras páginas por todo el trabajo que hay detrás, pues hoy les traigo una aplicación web que nos va a ayudar muchísimo para los que recién empezamos y queremos ir probando la experiencia móvil que podría dar nuestra web.  
  

## Mobify

  
  

![](http://l4c.me/uploads/mobify-1316870238_full550.jpg)

  
  
[Mobify](http://www.Mobify.com) es una aplicación web muy interesante que nos ayuda reestructurar nuestra web para hacerla compatible para móviles y es muy fácil de usar: solo tenemos que **darnos de alta** en la página luego **iniciar sesión** y ahí estaremos en un entorno así  
  

![](http://l4c.me/uploads/tutomobify-1316871129_full550.jpg)

  
  
Ahí vemos que yo ya tengo 3 dominios que ya he editado, entre ellos **Cristalab** ![^^](/foros/images/smiles/icon_miau.gif) (a ustedes les aparecerá cuando ya tengan los suyos lo más probable es que pasen a la siguiente imagen) no te preocupes **@freddier** se puede hacer con cualquier web en este caso yo usare la de **[Cristalab](https://www.cristalab.com/)** para la explicación y para que vean cuán potente es la herramienta.  
  

## PASO 1: configurar el sitio desde el panel

  
Luego de introducir la web a la queramos movilizar nos aparecerá este **panel.**  
Este es el primero de los tres pasos a seguir: **_“elegir”_**, aquí debemos seleccionar todas las divisiones que queramos que aparezcan en nuestra versión móvil, todas las **áreas rojas** son las que aparecerán en la versión móvil  
  

![](http://l4c.me/uploads/panelrojo-1316871674_full550.jpg)

  
  
Luego presionamos el botón de siguiente que está en la parte superior derecha y así pasar al 2do paso: **“el diseño”**  
  

## PASO 2: el diseño

  
  

![](http://l4c.me/uploads/editor-1316874441_full550.jpg)

  
  
Aquí nos encontramos con la tarea principal que es un editor de css ya que nuestra página no los conservará por completo dependiendo de cómo hayan realizado su css. En este caso yo me encontré así la web que por cierto el html es impecable; las imágenes de por sí ya estaban adaptadas: (**gracias equipo de Cristalab** gente así me hace la vida más feliz ![:)](/foros/images/smiles/icon_happy.gif) ). Aquí sólo me dediqué a poner **css** así que manos a la obra! **Go go go!!**  
  
Después de un rato en el que juntando _habilidades ninja_ y averiguar clase por clase y colocar el respectivo **css** quedo lista la home de cristalab móvil, tratando de ser lo más fiel al diseño de la web de escritorio.  
  
Aparte del css también le hice un pequeño **banner** para la cabecera lo más parecido a la web actual para que se vea aún mejor, esto lo hice con la opción de **_agregar html_** y sólo puse imagen que adapté desde [Photoshop](https://www.cristalab.com/tags/photoshop/).  
  

![](http://l4c.me/uploads/cristalabmovil-1316872730_full550.jpg)

  
  
Luego que terminas de editar pasamos al tercer y último paso que es la **“administración”**  
  

## PASO 3: Administración

  

![](http://l4c.me/uploads/administracion-1316874106_full550.jpg)

  
  
Aquí nos muestra las secciones que hayamos editado y las opciones para **detección de dispositivos y personalizar el dominio**  
  

![](http://l4c.me/uploads/dispositivos-1316874130_full550.jpg)

  
  
Así es, con un pequeño código que insertamos en el head de nuestra web detectaremos a todos los dispositivos móviles que se conecten a ella.  
  

**Código :**

```
<script type="text/javascript" src="http://cristalab.mobify.com/mobify/redirect.js"></script>
<script type="text/javascript">try{_mobify("http://cristalab.mobify.com/");} catch(err) {};</script>
```

  
  
También podemos personalizar nuestro dominio como por ejemplo [http://m.tuweb.com](http://m.tuweb.com) con una pequeña configuración de tu **cpanel** o servicio que tengas para la administración de tus páginas.  
  
Esto es todo, espero les haya gustado y usen la herramienta si están en apuros por volver su web móvil.  
  

## Algunas observaciones

  

  
*   yo hice varias de las vistas de Cristalab, pueden entrar desde sus dispositivos móviles o cualquier navegador adaptando el tamaño a [http://cristalab.mobify.me/](http://cristalab.mobify.me/)  
      
    
*   si incluyeran el script en la head de cristalab detectaría automáticamente los dispositivos  
    

  
  
  
una fotos más del resultado:  
  

![](http://l4c.me/uploads/web-1316876586_full550.jpg)