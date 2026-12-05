---
title: "Etiquetas de HTML5"
author: guitarleo
date: 2012-12-29
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 41468
originalUrl: https://www.cristalab.com/tutoriales/etiquetas-de-html5-c109153l/
---

Hola, bienvenido, a continuación voy a dar un **ejemplo básico** de las [etiquetas de HTML5](https://www.cristalab.com/tags/html5/) espero sea didáctico ya que recién estoy empezando a asimilar esta tecnología y como dice Jack el destripador vamos por partes, para empezar mostraré esta imagen...  
  

![](http://l4c.me/uploads/etiquetas-html5-1356774590_full550.JPG)

  
  
Si la viste te has podido dar cuenta que está señalada con diferentes etiquetas como **header** que contiene tanto el texto del encabezado como la etiqueta **nav** que incluirá los links de navegación.  
  
Inicializamos el HTML5 con:  
  

**Código :**

```
<!DOCTYPE html>
```

  
  
Creamos la etiqueta **header**:  
  

**Código :**

```
<html>
   <body>
      <header>
      </header>
   </body>
</html>
```

  
  
Dentro del **header** incluimos el texto del encabezado y el menú de navegación usando la etiqueta **nav**  
  

**Código :**

```
<html>
   <body>
      <header>
         <div>
         <h1>ANIMACION PARA EL SITE<h1>
         </div>
      <nav>
         <ul>
            <li><a href="#" title="link1">link1</a></li>
            <li><a href="#" title="link2">link2</a></li>
         </ul>
      </nav>
      </header>
   </body>
</html>
```

  
  
Ahora para continuar damos un vistazo nuevamente a la imagen inicial y si te puedes percatar que hay una etiqueta indicada llamada **section** que contiene tanto a la etiqueta **article** que incluye una imagen de etiquetas y la etiqueta **aside** que incluye un texto descriptivo de contenido.  
  
Creamos la etiqueta **section** seguido al final del **header**  
  

**Código :**

```
<html>
   <body>
      <header>
         <div>
            <h1>ANIMACION PARA EL SITE<h1>
         </div>
      <nav>
         <ul>
            <li><a href="#" title="link1">link1</a></li>
            <li><a href="#" title="link2">link2</a></li>
         </ul>
      </nav>
      </header>
      
      <section>
      </section>
   </body>
</html>
```

  
  
Luego dentro de la etiqueta **section** creamos las etiquetas article y aside:  
  

**Código :**

```
<html>
   <body>
      <header>
         <div>
            <h1>ANIMACION PARA EL SITE<h1>
         </div>
         <nav>
            <ul>
               <li><a href="#" title="link1">link1</a></li>
               <li><a href="#" title="link2">link2</a></li>
            </ul>
         </nav>
      </header>
      
      <section>
         <article>
         </article>
         <aside>
         </aside>
      </section>
   </body>
</html>
```

  
  
En la etiqueta **article** incluiremos la imagen de etiquetas y en la etiqueta **aside** el texto del contenido  
  

**Código :**

```
<html>
   <body>
      <header>
         <div>
            <h1>ANIMACION PARA EL SITE<h1>
         </div>
      <nav>
         <ul>
            <li><a href="#" title="link1">link1</a></li>
            <li><a href="#" title="link2">link2</a></li>
         </ul>
      </nav>
      </header>
      
      <section>
         <article>
            <div>
               <img src="estructura-tema-html5.gif" title="animacion">
            </div>
         </article>
         <aside>
            <div>
               <p>
               Hola esta es la animación para el site....
               </p>
            </div>
         </aside>
      </section>
   </body>
</html>
```

  
  
Ahora toca dar un vistazo más a la imagen inicial donde podrán notar que nos falta tomar en cuenta una etiqueta más que es la llamada **footer** y no por última la menos importante ya que contiene información relevante sobre la empresa como correo,web, teléfono, etc...  
  
Inicializamos la etiqueta **footer** seguido del cierre de la etiqueta **section**  
  

**Código :**

```
<html>
   <body>
      <header>
         <div>
            <h1>ANIMACION PARA EL SITE<h1>
         </div>
      <nav>
         <ul>
            <li><a href="#" title="link1">link1</a></li>
            <li><a href="#" title="link2">link2</a></li>
         </ul>
      </nav>
      </header>
         <section>
            <article>
               <div>
                  <img src="estructura-tema-html5.gif" title="animacion">
               </div>
            </article>
            <aside>
               <div>
                  <p>
                  Hola esta es la animación para el site....
                  </p>
               </div>
            </aside>
         </section>
      <footer>
      </footer>
   </body>
</html>
```

  
  
Para finalizar, incluimos datos e información de la empresa dentro de la etiqueta **footer**  
  

**Código :**

```
<html>
   <body>
      <header>
         <div>
            <h1>ANIMACION PARA EL SITE<h1>
         </div>
      <nav>
         <ul>
            <li><a href="#" title="link1">link1</a></li>
            <li><a href="#" title="link2">link2</a></li>
         </ul>
      </nav>
      </header>
      <section>
         <article>
            <div>
               <img src="estructura-tema-html5.gif" title="animacion">
            </div>
         </article>
         <aside>
            <div>
               <p>
               Hola esta es la animación para el site....
               </p>
            </div>
         </aside>
      </section>
      <footer>
         <div>
            <span>CopyRight 2013</span>
            <a href="#">Netesa Latinoamerica</a>
            <a href="#">www.netesa.pe</a>
         </div>
      </footer>
   </body>
</html>
```

  
  
Espero que les haya servido para familiarizarse un poco con las etiquetas y también dejar la interrogante de si el uso de las tablas es viable en HTML5 o si es algo desfasado su utilización. Solo eso, cuídense y saludos...