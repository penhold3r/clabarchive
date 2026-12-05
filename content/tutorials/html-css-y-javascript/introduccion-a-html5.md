---
title: "Introducción a HTML5"
author: Freddie
date: 2010-10-25
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 231415
originalUrl: https://www.cristalab.com/tutoriales/introduccion-a-html5-c92171l/
---

HTML5 es la actualización de HTML, el lenguaje en el que es creada la web. HTML5 también es un termino de marketing para agrupar las nuevas tecnologías de desarrollo de aplicaciones web: HTML5, CSS3 y nuevas capacidades de Javascript.  
  
La versión anterior y más usada de HTML, HTML4, carece de características necesarias para la creación de aplicaciones modernas basadas en un navegador. El uso fuerte de Javascript ha ayudado a mejorar esto, gracias a frameworks como [jQuery](https://www.cristalab.com/tutoriales/tutorial-de-jquery-c214l/), [jQuery UI](http://jqueryui.com/), [Sproutcore](https://www.cristalab.com/blog/sproutcore-la-competencia-en-javascript-a-flex-y-flash-c58098l/), entre otros.  
  
Flash en especial ha sido usado en reemplazo de HTML para desarrollar web apps que superaran las habilidades de un navegador: Audio, video, webcams, micrófonos, datos binarios, animaciones vectoriales, componentes de interfaz complejos, entre muchas otras cosas. Ahora HTML5 es capaz de hacer esto sin necesidad de plugins y con una gran compatibilidad entre navegadores.  
  

    

  

## Nuevas etiquetas de HTML5

  
HTML4 y HTML5 son 100% compatibles entre sí. Todo el código que tienes en HTML normal seguirá funcionando sin problemas en HTML5. Para empezar a usar HTML5 lo único que tienes que hacer es colocar este [DOCTYPE](https://www.cristalab.com/tips/la-importancia-de-doctype-y-de-validar-xhtml-y-css-c57338l/) antes de la etiqueta <html>:  

**Código :**

```
<!DOCTYPE html>
```

  
Es un DOCTYPE mucho más simplificado que [XHTML](https://www.cristalab.com/tutoriales/tutorial-basico-de-xhtml-c143l/) (cuyas reglas siguen siendo usadas) y te permite usar todas las habilidades de HTML5 sin que nada de lo que ya tienes programado deje de funcionar.  
  
Las principales etiquetas HTML5 nuevas no tienen una representación especial en pantalla. Todas se comportan como un <div> o un <span>. Pero cada una tiene un significado semántico superior a un simple div o span.  
  

### <header>

  
Hacer cosas como <div id="header"> es un poco estúpido cuando el 99% de los proyectos web tienen una cabecera. <header> está diseñada para reemplazar la necesidad de crear divs sin significado semántico.  
  

### <hgroup>

  
Muchos headers necesitan múltiples títulos, como un blog que tiene un titulo y un tagline explicando el blog. <hgroup> permite colocar un h1, h2 y h3 dentro del header sin afectar el SEO, permitiendo usar otro h1 en el sitio.  
En el HTML actual, sólo puedes usar h1 una vez por sitio o el h1 pierde prioridad de SEO.  
  

### <nav>

  
Igual que <header>, <nav> está diseñado para que ahí coloques la botonera de navegación principal. Puedes colocar cualquier etiqueta dentro, aunque lo recomendado es usar listas <ul>. **Sólo puedes tener un <nav> por página**.  
  

### <section>

  
Define un área de contenido única dentro del sitio. En un blog, sería la zona donde están todos los posts. En un video de youtube, habría un section para el video, uno para los datos del video, otro para la zona de comentarios.  
  

### <article>

  
Define zonas únicas de contenido independiente. En el home de un blog, cada post sería un article. En un post del blog, el post y cada uno de sus comentarios sería un <article>.  
  

### <aside>

  
Cualquier contenido que no esté relacionado con el objetivo primario de la página va en un aside. En un blog, obviamente el aside es la barra lateral de información. En el home de un periódico, puede ser el área de indicadores económicos.  
  

### <footer>

  
Este es obvio. Es el pie de página y todo lo que lo compone.  

**Atención: _div_ no está muerto :**

Estas nuevas etiquetas no significan que ya no se use <div>. Div siempre debe usarse cuando necesites una caja con objetivos de diseño gráfico o cualquier cosa que no tenga significado semántico. Sólo usa las etiquetas semánticas de HTML5 donde sean necesarias.

  
  

## Ejemplo de blog hecho con HTML5

  

**Código :**

```
<header>
   <hgroup>
      <h1>El blog de Freddie</h1>
      <h2>Este es el blog de John Freddy Vega</h2>
   </hgroup>
</header>
<nav>
   Aquí va la botonera de navegación
</nav>
<section>
   <article>Aquí va un post, con su titulo en h2</article>
   <article>Aquí va un post, con su titulo en h2</article>
   <article>Aquí va un post, con su titulo en h2</article>
</section>
<aside>
   Barra lateral con cosas que nadie lee, como cuentas de twitter, facebook, posts viejos, etc.
</aside>
<footer>
   Pie de pagina, amenazas de copyright, etc.
</footer>
```

  
  

## Las etiquetas nuevas "importantes" de HTML5

  
Las etiquetas semánticas, a pesar de ser claves para posicionamiento en buscadores y buen desarrollo web, no son la razón por la que todo el mundo habla de HTML5. Video, audio y animación vectorial están en la lista de prioridades y en la boca de todas las personas que evangelizan su uso. Específicamente, las nuevas etiquetas son:  
  

### <video>

  
Inserta video sin necesidad de plugins. Es muy fácil usarla, pero cada navegador soporta codecs diferentes de video, lo que hace necesario recodificar un video en múltiples codecs.  
  

### <audio>

  
Lo mismo que video, pero sin video. Puede usar múltiples formatos, en especial mp3, pero también depende del navegador.  
  

### <input \*>

  
Input ya existía como la etiqueta para insertar cajas de texto y botones. Ahora es más poderosa, con la capacidad de insertar cajas tipo "email" que se autovalidan, calendarios tipo "date", sliders, números, entre otras.  
  

### <canvas>

  
Un área de dibujo vectorial y de bitmaps con Javascript. Es un API de dibujo entero para Javascript.  
  

### <svg>

  
Una etiqueta, igual que <img>, para insertar dibujos y animaciones vectoriales al estilo de Flash. Todo basado en el estándar abierto SVG (Scalable Vector Graphics), derivado de XML.  
  

## La segunda revolución de la web y el soporte de HTML5 en navegadores viejos

  
HTML5 trae al mundo del desarrollo web habilidades que, siendo el 2010, era casi vergonzoso no tener. Cosas como <video> y <canvas> eran más que necesarias. Sin embargo, no es el primer gran cambio de internet. La primera gran revolución del desarrollo web vino en el 2004 con Gmail, al traer a la luz el objeto [XmlHttpRequest](https://www.cristalab.com/tutoriales/introduccion-a-ajax-con-php-y-formularios-c165l/), más conocido como [AJAX](https://www.cristalab.com/tutoriales/tutorial-de-ajax-c162l/).  
  

![](https://www.cristalab.com/images/tutos/html5/ajax-xml.jpg)

  
Lo que pocos saben es que AJAX fue creado por Microsoft para Internet Explorer 5 en 1999. **Sí**, el navegador responsable de detener la innovación en los estándares web también es el creador de la innovación más importante sin la cual, cosas como Gmail, Facebook, Google Maps o quizás Twitter, habrían sido inviables.  
  

![](https://www.cristalab.com/images/tutos/html5/fuuuuu.jpg)

  
Internet Explorer, claro, es también la razón de la poca adopción de HTML5. Sin embargo, hay formas de que las etiquetas semánticas de HTML5 y atributos de CSS3 funcionen en IE. Gracias a los grandes hackers del mundo:  

*   **[HTML5 Enabling Script](http://remysharp.com/2009/01/07/html5-enabling-script/)**: Permite usar las etiquetas semanticas dentro de IE6, 7 y 8 como si fueran divs normales, estilizables por CSS. Sin este script, las etiquetas son ignoradas en IE y es imposible agregarles diseño a ellas o cualquier elemento dentro de ellas.  
    
*   **[IE-CSS3](http://fetchak.com/ie-css3/)**: Usando arcanas técnicas (DirectX y VML), este raro script permite usar cosas como bordes redondeados y sombras sobre objetos de CSS3 en IE6, 7 y 8. Es magia negra, les digo!  
    
*   **[Modernizr](http://www.modernizr.com/)**: Cuando todo falla, con Modernizr puedes detectar si el navegador tiene soporte para multiples capacidades de Javascript, HTML5 y CSS3. Si no, tu mismo puedes codear la solución o alternativa.

  
Gracias a estos scripts y a los valientes hackers del mundo que los escribieron, podemos ser desarrolladores felices.  
  

![](https://www.cristalab.com/images/tutos/html5/awesome-emoticon.png)

  

## Nuevas capacidades de Javascript

  
Javascript, el lenguaje favorito del desarrollador de frontend y experiencias de usuario en la web, ha recibido muchas habilidades nuevas. Esta es una lista de las más importantes.  
  

### Web Storage

  
Una cookie es la forma más casposa de guardar información en el lado del cliente. También es la única forma. Las cookies no pueden guardar más de 4KB por cookie, 100KB por dominio. Muy poco. Pero al mismo tiempo, todo el contenido de las cookies va pegado a cualquier petición HTTP que hagas al servidor. Lo que significa que por cada vez que el usuario recarga la página o baja una imagen, tiene que subir los KB que pesan todas las cookies que le hemos dado.  
  
Las cookies apestan.  
  
Web Storage soluciona este problema. Son variables que puedes guardar en el disco del usuario, con soporte en todos los navegadores (incluyendo IE8), puedes guardar hasta 5MB y no sólo texto. Cualquier tipo de datos cabe en un Storage.  
  

### Web SQL

  
Este me gustaba. Es una base de datos tipo SQLite controlable con sólo Javascript. Pero [Internet Explorer 9 declaró que no implementará Web SQL](http://www.theopensourcery.com/keepopen/2010/html5-web-sql-database/) y la realidad es que Web Storage es más que suficiente para la mayoría de usos. Así que nada, esto por ahora no sirve.  
  

### Web Workers

  
¿Ustedes sabían que Javascript sólo puede hacer una cosa al tiempo? Gran parte de la razón por la que Wave falló y las web apps son simples es porque la multitarea es imposible. Web Workers soluciona eso. Web Workers permite tener multiples .js corriendo en paralelo en una misma página. Haciendo tareas complejas más veloces gracias al multithreading.  
  

### Web Sockets

  
Igual que XMLSockets en Actionscript, Web Sockets permite hacer aplicaciones multiusuario en tiempo real, como juegos, chats, notificaciones, etc. Si el navegador no tiene soporte de Web Sockets, es posible usar implementaciones multiuser en Javascript como [PubSubHubBub](https://code.google.com/p/pubsubhubbub/).  
  

### Arrastrar y soltar

  
Vete a gmail, crea un email e intenta arrastrar un archivo del explorador de archivos al mail. Verás que es posible adjuntarlo con sólo arrastrarlo. El gesto de arrastrar y soltar ahora es posible gracias a HTML5. Puedes traer trozos de datos o archivos enteros.  
  

### Geolocalización

  
Mi favorita. El navegador hará uso de **muchos métodos** (GPS, Skyhook, Google Geo, IP) para darte la latitud y longitud de tus usuarios. Obviamente, ellos tienen que dar permiso. Lo mejor es que funciona en cualquier PC, no sólo en teléfonos ¿No me crees? Prueba [este demo](http://html5demos.com/geo) y dime en los comentarios qué tan cerca de ti te encontró.  
**Bonus**: Si tienes wifi prendido, tiene mejores posibilidades de encontrarte.  
  

## Nuevas capacidades de CSS3

  
Diseñar en [CSS](https://www.cristalab.com/tags/css/) ha sido una mezcla entre risas de victoria y gritos de ira. No sólo por la falta de compatibilidad con IE, sino porque cosas como bordes redondeados en tamaños dinámicos requiere múltiples divs, estilos y cuatro PNGs diferentes en el mejor de los casos. Ya no más, [CSS3](https://www.cristalab.com/tags/css3/) es hermoso y trae para ti opciones que hacen el diseño estúpidamente fácil.  
  

### @font-face, @fucking-font-face

  
Es la capacidad de usar CUALQUIER FUENTE EN HTML. Sin necesidad de Flash, Cufon, SiFR u otras cosas de hippies. ¿Saben qué otra cosa? Esto funciona perfecto desde Internet Explorer 6 para arriba ¿Y saben qué más? NADIE LO USA.  
  
_Fucking @font-face, how does it work?_  
  

### Selectores CSS

  
¿Te ha tocado hacer un diseño donde una lista o tabla tiene algunos elementos en blanco y los otros en gris? Como una cebra. Antes, la única forma era hacerlo a mano o con un script del lado del server. Ahora, con CSS3, sólo tienes que especificar un color para "odd" y otro para "even" y listo.  
  
Igualmente, puedes crear estilos para el primer elemento y otro para el último. O estilos para etiquetas iguales con ciertos atributos diferentes en HTML. Y esto es muy compatible desde IE8.  
  

### Columnas de texto

  
¿Sabes cómo se hacía antes que varios párrafos de texto se dividiera en columnas con HTML? **No se podía**. Ahora sólo requieres un atributo CSS para lograrlo. Y puedes controlar la cantidad de columnas, el espacio entre ellas, lineas de separación, etc.  
  

### Opacidad, transparencia, canales alpha, contraste, saturación y brillo

  
Autodescriptivo. Vuelve lo que quieras transparente u opaco con una instrucción. Imágenes, textos, sombras, bordes, lo que sea. O si quieres convertir una foto en blanco y negro o sepia, lo puedes hacer con **sólo CSS**.  
  

### Animaciones de transición y transformación

  
Las animaciones que antes lograbas con jQuery o Javascript ahora pueden [ser logrados sólo con CSS](https://www.cristalab.com/tips/animaciones-css3-en-html-con-jquery-c91636l/). Con una ventaja adicional, al hacerlo con CSS, las animaciones vendrán aceleradas por hardware. Mucho más veloces, sobre todo en dispositivos móviles.  
  

### Bordes redondeados

  
Sí. [Con una instrucción](https://www.cristalab.com/tips/bordes-redondeados-con-css3-c69441l/) puedes hacer que cualquier caja tenga [bordes redondeados](https://www.cristalab.com/tips/bordes-redondeados-en-css-3-con-border-radius-c91377l/) como quieras. Olvidate de crear múltiples divs, cortar pngs y otros temas arcaicos.  
  

### Reflecciones, gradientes y sombras

  
Si no has superado la web 2.0, puedes poner reflecciones a cualquier elemento HTML. Pero lo interesante es crear gradientes para fondos y sombras para cajas o texto, todo en una sola linea de código y con el mismo nivel de complejidad que logras con una sombra en Photoshop o Fireworks.  
  

## Sitios de uso general que ya están usando HTML5

  
Esta es una lista corta de sitios que ahora mismo, en producción, usan HTML5. Si conoces más, **por favor compartelos en los comentarios** y los voy agregando a la lista, con tus créditos.  
  

### [Twitter](https://twitter.com/) y m.twitter.com

  

![](https://www.cristalab.com/images/tutos/html5/m.twitter.com.png)

  
Casi todo el diseño de las versiones desktop y móvil de Twitter usan intensivamente CSS3. En especial por los bordes redondeados. En la versión móvil de Twitter se usa geolocalización sumado a Google Geolocation Services para geolocalizar los tweets.  
  

### [Vimeo/m/](https://vimeo.com/m/) y m.youtube.com

  

![](https://www.cristalab.com/images/tutos/html5/vimeo-mobile.jpg)

  
Las versiones móviles de Vimeo y Youtube para teléfonos, así como sus versiones para tablets (iPad, Samsung Galaxy Tab, Playbook, etc) están hechas sólo con HTML5. CSS3 para los diseños y obviamente la etiqueta <video> para servir los videos, sin necesidad de Flash.  
  

### Gmail.com

  

![](https://www.cristalab.com/images/tutos/html5/gmail-arrastrar-soltar.png)

  
Gmail usa Web Storage para guardar en el disco del usuario los más recientes correos. Así puedes acceder a ellos temporalmente si se cae la conexión. También usa Drag and Drop para arrastrar y soltar archivos adjuntos, entre otras habilidades de CSS3 para diseño.  
  

### [Scribd.com](http://www.scribd.com/)

  

![](https://www.cristalab.com/images/tutos/html5/scribd.com.png)

  
Scribd es un servicio que convierte cualquier PDF, PPT o PSD en HTML plano, con texto seleccionable y rendereado en el navegador, gracias en especial a @font-face y SVG.  
  

### Facebook

  

![](https://www.cristalab.com/images/tutos/html5/facebook.png)

  
Las versiones móviles y desktop de Facebook hacen un uso intensivo de CSS3 para diseño y animaciones, así como de Web Sockets (o Pubsubhubbub) para las notificaciones de actividad y el chat. Muchas apps de Facebook usan otras capacidades.  
  

### [TiaXime.com](http://tiaxime.com/)

  

![](https://www.cristalab.com/images/tutos/html5/tiaxime.png)

  
El diseño de Tia Xime sería infernal de implementar si no fuera por CSS3. Que se joda la gente que usa IE6.  
  

## ¿Pero esto en serio lo puedo usar ahora mismo?

  
El mejor sitio que puede responderte eso es [CanIUSe.com](http://www.caniuse.com/). Donde encontrarás una lista de todas las capacidades de HTML5, CSS3 y el nuevo Javascript, junto a una tabla de compatibilidad. Sin embargo, no te asustes demasiado si ves muchos cuadros rojos. Recuerda los scripts que mencioné arriba como **IE-CSS3** o **HTML5 Enabling Script**. Gracias a ellos, muchos de esos rojos se convierten en verdes.  
  
Aun así, muchos dirán que IE6 sigue siendo la razón por la que no usan HTML5. Bueno, quiero mostrarles las estadísticas de una semana de un sitio **que no es Cristalab**, sino una web de audiencia genérica, gente normal que usa la web. El público más general posible:  
  

![](https://www.cristalab.com/images/tutos/html5/analytics-ie.png)

  
¿Parece que IE tiene mucho mercado, a pesar de estar cediendo, verdad? Bueno, miremos más de cerca a IE a ver quién usa realmente IE6:  
  

![](https://www.cristalab.com/images/tutos/html5/analytics-ie6.png)

  
Sólo el 14% usa IE6. Y si el total de usuarios de IE es del 49%, eso significa que los usuarios de IE6, en total, son **solamente el 6.8% de las visitas**. En síntesis:  
  
**FUCK IE6!!**  
  
No tienen por qué sufrir. Soportar IE6 es más caro que las visitas que aporta. Manden al carajo IE6 y vivan el feliz mundo de HTML5.  
  
Más tutoriales de [HTML5](https://www.cristalab.com/tags/html5/) vienen en camino en Cristalab.