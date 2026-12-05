---
title: "Cómo crear un Pop-Up en JavaScript"
author: Distriker
date: 2009-03-06
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 49562
originalUrl: https://www.cristalab.com/tutoriales/como-crear-un-pop-up-en-javascript-c69825l/
---

Aquí os traigo un pequeño tip sobre como crear un Pop-Up en [JavaScript](https://www.cristalab.com/tips/tags/photoshop). También os explico algunas de sus variantes, espero que os ayude a todos. **No** coloco todas las variantes aquí, solo unas cuantas, mas adelante pondré mas.  
  

## El Pop-Up

  
El codigo del **Pop-Up** es el siguiente:  
**Código**:  

**Código :**

```
<script>
window.open("http://www.foro-informaticos.com","","width=550,height=420")
</script>
```

  
  
[Pruebenlo.](http://lab.net23.net/Ej.JS1.html)  
Recordatorio: Desactivar "Bloquear ventana emergente".  
  
Los scripts hay que ponerlos entre las etiquetas <script></script>, recuerden esto para siempre ![;)](/foros/images/smiles/icon_wink.gif).  
  
En el **Pop-Up** (_ventana secundaria_) puede tener varias variaciones. Una puede ser la de ponerle la barra de desplazamiento:  
  

## La barra de desplazamiento

  
Ahora viene la pregunta, ¿Como se colocan esas barras de desplazamiento? Muy sencillo. Solo teneis que añadir despues de height y separando con una coma:  
  
**Código**:  

**Código :**

```
scrollbars=yes
o
scrollbars=1
```

  
  
_Información: 1= Si - 0= No_  
  
Entonces, quedaría así:  
  
**Código**:  

**Código :**

```
<script>
window.open("http://www.foro-informaticos.com","","width=550,height=420,scrollbars=yes")
</script>
```

  
o así:  

**Código :**

```
<script>
window.open("http://cristalab.com","","width=550,height=420,scrollbars=1")
</script>
```

  
  
[Pruebenlo.](http://lab.net23.net/Ej.JS2.html)  
<i>Recordatorio: Desactivar "ventana emergente"</i>.  
  

## La barra de estado

  
También le podeis agregar la barra de estado, solamente añadiendo esto:  
  
**Código**:  

**Código :**

```
menubar=yes
```

  
o  

**Código :**

```
menubar=1
```

  
  
Recuerden, si quereis que no tenga el menubar, no hace falta que se lo pongais ![;)](/foros/images/smiles/icon_wink.gif).  
  
Quedaría así:  
  
**Código**:  

**Código :**

```
<script>
window.open("http://cristalab.com","","width=550,height=420,menubar=yes,scrollbars=yes")
</script>
```

  
  
[Pruebenlo](http://lab.net23.net/Ej.JS3.html)  
_Recordatorio: Desactivar "ventana emergente"_.  
  
¿Qué os parece? ¿Os ha gustado? ¿Os ha servido? ¿Alguna duda? Si es así, preguntadla.  
  
En realidad, un **Pop-Up** suele ser una ventana sin nada o con el minimo, pero ustedes pueden buscar mas atributos que se le puedan atribuir a este sencillo codigo, venga, animense ![;)](/foros/images/smiles/icon_wink.gif).  
  
Espero que os haiga gustado.  
  
Puede que mas adelante publique mas de mis cosillas ![;)](/foros/images/smiles/icon_wink.gif).  
  
Saludos