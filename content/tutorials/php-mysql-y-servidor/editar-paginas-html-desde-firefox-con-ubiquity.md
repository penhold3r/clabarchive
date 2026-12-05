---
title: "Editar páginas HTML desde Firefox con Ubiquity"
author: M@U
date: 2008-09-13
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 26542
originalUrl: https://www.cristalab.com/tutoriales/editar-paginas-html-desde-firefox-con-ubiquity-c60963l/
---

[Ubiquity](http://labs.mozilla.com/2008/08/introducing-ubiquity/) es un nuevo experimento de Mozilla.Labs con bastantes funciones y un alto espectro de posibilidades.  
  
Con este [tip](https://www.cristalab.com/tips/) lo que pretendo es compartir algunos de los comandos que maneja Ubiquity, muy útiles en la edición de código HTML ajeno, que he ido descubriendo y probando poco a poco por simple gusto al PlugIn, y lo digo como **[usuario de algunos _kiddie.scripts_](http://love4clab.com/fotos/MAU/fireshot-greasemonkey-stylish-mode)** de **[GreaseMonkey](https://addons.mozilla.org/es-ES/firefox/addon/748)**.  
  
Ahora, quizá te preguntes: _"bueno, ¿si hacen casi lo mismo por que no continuar con GreaseMonkey?, tiene un lindo monito de Favicon, y mucha más fama!"_.  

*   Si este fue un caso similar al tuyo; considero que se debe al manejo de _0 lineas de código_ y ningún conocimiento necesario de programación. La lógica desventaja que conlleva esto es que no podrás compartir tu trabajo de la misma manera
*   Si no lo fue; continua leyendo !

  

## Requisitos

  

1.  Estar utilizando (preferentemente) a partir de aquí **[Mozilla FireFox 3](http://www.mozilla-europe.org/es/firefox/)**.  
    
2.  La versión **[Prototipo de Ubiquity](http://labs.mozilla.com/2008/08/introducing-ubiquity/#qe8a)** Instalada obviamente.

  
  

## Procedimiento y Comandos de Edición

  
Ahora continuo a mostrar algunos de los comandos mas interesantes, que probablemente (de no ser por el JavaScript) quitaran peso y muchas lineas de código a GreaseMonkey.  
  
Ademas, recuerdo o en caso de no saberlo aclaro que no es necesario escribir todo el comando, normalmente basta con poner algunas de las iniciales.  
  

### Delete HTML \[_"delete", "seleccion"_\]

Este comando solo funciona después de utilizar el de "_delete_". Ya que permite eliminar cualquier elemento del sitio que busques modificar, solo debes seleccionarlo, llamar al comando delete, y pulsar _Enter_. Inclusive lo veras con un bonito efecto _Smooth_. Intentalo:  
  

Hey ! ¿Crees poder eliminarme? ![:P](/foros/images/smiles/icon_razz.gif)

  
  

### unDelete \[_"undelete"_\]

Este comando hace lo contrario al "Delete" ya que devuelve el ultimo elemento borrado. Prueba y devuelve el contenido de arriba.  
  

### Edit-Page \[_"edit-page"_\]

Este en lo personal es de los mas divertidos, ya que transforma toda la pagina en una versión empotrable de la misma, que te permitirá cambiar el tamaño de los Divs, Imágenes, Texto, etc... Ademas de que puedes agregar, eliminar o cambiar los botones y texto en general, agregando notas a libre gusto. Con un simple drag & drop te sera posible cambiar todo, y sin un poco de código siquiera.  
  
Reemplaza el texto, cambia de tamaño este campo, o juega con esta:  
  

![](https://www.cristalab.com/images/tips/hack/Ubiquity/ImagenExample.png)

  
  

### Stop-Editing-Page \[_"stop-editing-page"_\]

Al igual que "_unDelete_", este comando funciona únicamente después de utilizar "_edit-page_", ya que termina el modo de edición que este mismo crea.  
  

### Translate \[_"translate", "text", "to languaje", "from language"_\]

Este comando es de los mas útiles también, ya que permite cambiar de idioma sin actualizar la pagina de la mas agradable manera. Como escribí mas arriba no es necesario escribir todo el comando; tan solo las primeras lineas.  
  
Por ejemplo intenta introducir el texto señalado abajo:  
  

多くのおめでとう！

  

tra this to spa fro jap _\+ Enter_

  
  

![](https://www.cristalab.com/images/tips/hack/Ubiquity/Japanise.png)

  
  
Esto funciona de la siguiente manera; trabajando en 4 partes:

1.  "tra" es por la abreviación a _translate_. Igual puede funcionar la palabra completa.
2.  "this" es para referirse al texto seleccionado, y no a una introducción adicional.
3.  "to spa" se refiere a to Spanish, es decir que traduciremos el texto al español.
4.  Finalmente, "fro ja" es de from Japanise, que en este caso estamos traduciendo del japones.

  
  

### Zoom \[_"zoom", "percent"_\]

Como su nombre lo indica, solamente crea un zoom dentro del código fuente de la pagina. **[Aunque puede resultar útil para algunos Clabers !](https://www.cristalab.com/foros/t59824_el-ancho-de-clab-no-lo-quieres-ver-a-1024.html)**  
  

### HighLight \[_"highlight", "text"_\]

Este es uno de los mas sencillos, ya que únicamente subraya el texto seleccionado (_this_).  
  

### Syntax-Highlight \[_"syntax-highlight", "text"_\]

Este comando agrega un campo de Texto con el código que introduzcas. Agregando color y formato al código, muy similar a las \[ php \] y \[ /php \] del foro.  
  

### View-Source \[_"view-source"_\]

Este comando te muestra en esta misma ventana todo el código fuente de la pagina. Equivalente al clásico _"CTRL+U"_.  
  

### TinyUrl \[_"tinyurl", "url to shorten"_\]

Este comando, aunque no tiene NPI que ver con el manjeo o edicion de HTML, realmente mola ! Es de los que mas me gustaron ya que permite convertir una extensa URL por medio de **[TinyUrl](https://tinyurl.com/)** a una muy pequeña:  
  

http://www.mapquest.com/maps/map.adp?ovi=1&mqma  
p.x=300&mqmap.y=75&mapdata=%252bKZmeiIh6N%252bI  
gpXRP3bylMaN0O4z8OOUkZWYe7NRH6ldDN96YFTIUmSH3Q6  
OzE5XVqcuc5zb%252fY5wy1MZwTnT2pu%252bNMjOjsHjvN  
lygTRMzqazPStrN%252f1YzA0oWEWLwkHdhVHeG9sG6cMrf  
XNJKHY6fML4o6Nb0SeQm75ET9jAjKelrmqBCNta%252bsKC  
9n8jslz%252fo188N4g3BvAJYuzx8J8r%252f1fPFWkPYg%  
252bT9Su5KoQ9YpNSj%252bmo0h0aEK%252bofj3f6vCP

  
tiny this: _Enter_

  
  

## Terminando

  
Como podrán ver se puede jugar de manera muy sencilla con el source de cada pagina. En mi caso **[quite los anuncios de FireFox en el home](http://cristalab.member.googlepages.com/FireFox.png)** que vienen como default en Google, ademas de los Ads en esta pagina. Y mejor aun, puedes grabar los cambios lo cual le da una ventaja sobre GreaseMonkey, que aunque es obvio que lleva mucho mas terreno gracias a la edición basada en JavaScript solucionara muchas cosas de una manera; _"0 Lineas"_.  
  

![](https://www.cristalab.com/images/tips/hack/Ubiquity/Friends.png)

  
  
Espero que a alguien le pueda ser de utilidad !