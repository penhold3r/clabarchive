---
title: "Instala Themes y Plugins en Notepad++"
author: nicocedron
date: 2012-11-02
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 109005
originalUrl: https://www.cristalab.com/tutoriales/instala-themes-y-plugins-en-notepad--c108492l/
---

Notepad++ es un buen editor de código pero si le instalamos los plugins adecuados puede ser aún mejor. En este tutorial te mostraré cómo cambiar el fondo de color mediante un template en XML y qué [plugins de Notepad++](https://www.cristalab.com/tags/plugins/) debes tener instalados para trabajar lo más cómodo posible.  
  
Antes que nada [descarga la ultima versión desde el sitio oficial](http://notepad-plus-plus.org/download/)  
  

![](http://l4c.me/uploads/notepad-1351887107_full550.jpg)

  
  

## Cambiar idioma de Notepad++

  
Si tu notepad++ está en Inglés y lo quieres en español, puedes cambiar el idioma dirigiéndote a **Settings->Preferences** en la pestaña **"General"** veras el recuadro de **"Location"** donde deberás seleccionar Español y hacer clic en cerrar.  
  
  

## Cambiar color de fondo

  
Al iniciar el programa se ve un simple editor de fondo blanco y letras oscuras. Eso cansa la vista, así que [acá te dejo un Theme para Notepad++](http://www.mediafire.com/view/?wb85qyaq2ydc7gh) modificado por mí con un fondo oscuro y letras bien definidas  
  
Para activarlo debes pegar el archivo en **C:\\Archivos de programas\\Notepad++\\themes** y seguir los siguientes pasos:  
  

![](http://l4c.me/uploads/sin-titulo-101-1351887391_full550.jpg)

  
  

![](http://l4c.me/fullsize/sin-titulo-102-1351887437.jpg)

  
  
Ahora a mirar el cambio:  
  
**Antes**  

![](http://l4c.me/uploads/sin-titulo-103-1351887578_full550.jpg)

  
  
**Después**  

![](http://l4c.me/uploads/sin-titulo-104-1351887621_full550.jpg)

  
  

## Plugins recomendados para Notepad++

  
Bien, ahora vamos a Instalar un par de Plugins para desarrollar mas rápido. Nos dirigimos a **Plugins->Plugin Manager->Show plugin Manager** y esperamos a que cargue la lista de plugins y vamos a buscar y marcar a **"Explorer"** y **"Zend Coding - Python"** que lo verán casi al final de la lista y le dan a Install.  
  
Una vez hecho eso, se instalarán los plugins y pedirá reiniciar Notepad++. Lo cierran y luego lo abren...  
  

### Activar los plugins instalados

### Explorer

Presionamos **Ctrl+Alt+Shift+E** y podrán visualizar un explorador de archivos al lado izquierdo de la pantalla... eso nos facilitará mucho la vida y explorar nuestros proyectos directamente desde ahí sin necesidad de una ventana extra del Sistema Operativo.  
  

![](http://l4c.me/uploads/sin-titulo-105-1351887759_full550.jpg)

  
  

### Zen Coding

Ahora vemos lo que hace el Zend Coding.  
  
Si sabes HTML, esto te gustará. En algún archivo del tipo HTML, ingresa esto **.caja** y presiona **Ctrl+Alt+Enter** y mira la magia. Zen Coding completa la estructura de las etiquetas HTML, y eso no es todo, muchos dirán que Sublime Text ya tiene eso... pero que yo sepa en Sublime Text sólo puede usar Zend Coding en archivos de tipo HTML. En cambio con Notepad++ puedes hacerlo en un archivo con cualquier extensión.  
  
También podrías probar esto, y presionar Ctrl+Alt+Enter y ver la magia.  
  

**Codigo :**

html\[lang=es\]>(head>title+meta\[charset=utf-8\]+meta\[name=robots content=all\])+body

  
  
o lo siguiente:  
  

**Codigo :**

ul>li\*4

  
  
[Pueden ver mas aquí.](https://code.google.com/p/zen-coding/wiki/ZenHTMLSelectorsEn)  
  

## Otros trucos de Notepad++

  
Vieron que en PHP si usas DIV's en los echo no se marcan las etiquetas en comienzo y fin, muchos se ponen a contar DIVS para saber si los cerraron bien o les falta uno. Eso se soluciona facil.  
  
Se dirigen a **Configuración->Preferencias** luego a la pestaña **"Otros Ajustes"** y en el Recuadro **"Marcar etiquetas coincidentes"** marcan las 3 opciones y le dan a Cerrar.  
  
Ahora si revisan en sus PHP's, los divs se marcarán donde comienzan y terminan.  
  
Si no recuerdas cómo escribir algo, presiona **Ctrl+Barra espaciadora** y te muestra un cuadro con _Coincidencias_ a lo que estas escribiendo.  
  
  
Espero les sea útil. Saludos...