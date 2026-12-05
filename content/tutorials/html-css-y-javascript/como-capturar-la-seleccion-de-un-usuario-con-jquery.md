---
title: "Cómo capturar la selección de un usuario con jQuery"
author: unmalnick
date: 2014-03-20
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 18335
originalUrl: https://www.cristalab.com/tutoriales/como-capturar-la-seleccion-de-un-usuario-con-jquery-c113015l/
---

En este sencillo tutorial aprenderemos a [capturar con jQuery cuando un usuario copia contenido](https://www.cristalab.com/tags/jquery/) de una página y la cantidad de caracteres.  
  

![](http://clabie.com/uploads/532b259e67c631fd2e000013_m.jpg)

  
  

### Capturar el evento de copiar

Primero vamos a escuchar el evento ‘copy’ por medio de jquery, para esto colocamos:  
  

**Código :**

```
>  $("body").on('copy', function (e) {
       // code
    });
```

  
  
En este caso el evento escuchará en todo el body, pero podemos poner el evento para cualquier contenedor de la página.  
  

### Capturar el evento de cortar y pegar

Si quisiéramos capturar el evento de cortar y pegar deberíamos tener algo como esto:  

**Código :**

```
>  $("body").on('copy cut paste', function (e) {
        // code
    });
```

  
  
Luego de que capturamos que el usuario está copiando código vamos a identificar la cantidad de caracteres, para esto usamos:  
  

**Código :**

```
>  window.getSelection();
```

  
  
Esta función nos identifica lo que el usuario tiene seleccionado, luego lo convertimos en un String y contamos su longitud de caracteres:  
  

**Código :**

```
>  data = new String(window.getSelection());
```

  
  

### Saber la cantidad de caracteres

Ahora si hacemos un .length a data sabremos la cantidad de caracteres  
  

**Código :**

```
>  data.length
```

  
  
Y quedaría así:  
  

**Código :**

```
$("body").on('copy', function (e) {
    data = new String(window.getSelection());
    console.log(data.length);
});
```