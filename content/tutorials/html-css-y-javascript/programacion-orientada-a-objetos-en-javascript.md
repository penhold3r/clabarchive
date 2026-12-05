---
title: "Programación orientada a objetos en Javascript"
author: andrewvergel
date: 2012-02-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 24023
originalUrl: https://www.cristalab.com/tutoriales/programacion-orientada-a-objetos-en-javascript-c103844l/
---

Hola buenas tardes, hoy les traigo un simple pero ilustrado ejemplo de lo que es la [programación orientada a objetos](https://www.cristalab.com/tags/poo/) en [javascript](https://www.cristalab.com/tags/javascript/), vamos a realizar un ejemplo simple de cargar un objeto en Javascript y luego mostrarlo en un div con [Jquery](https://www.cristalab.com/tags/jquery/).  

La programación orientada a objetos o POO (OOP según sus siglas en inglés) es un paradigma de programación que usa objetos y sus interacciones, para diseñar aplicaciones y programas informáticos. Está basado en varias técnicas, incluyendo herencia, abstracción, polimorfismo y encapsulamiento. Su uso se popularizó a principios de la década de los años 1990. En la actualidad, existe variedad de lenguajes de programación que soportan la orientación a objetos.  
_De la Wikipedia._

  

![](http://l4c.me/uploads/javascript-para-ejemplo-en-cristalab-1328990922_full550.jpg)

  
**Código Html**  

**Código :**

```
<div id="infousuario"><div>
```

  
**Codigo Javascript**  

**Código :**

```
var usuario = function (a){
    this.nombres=a;
    this.setEdad = function(value){
        this.edad=value;
    }
    this.setHtml = function(){
        $('#infousuario').html('Nombres:'+ this.nombres + ' Edad:' + this.edad);
    }
};

$(document).ready(function(){
    u =  new usuario('Andres');
    u.setEdad(18);
    u.setHtml();
});
```

  
  

## Explicación del Código Javascript

  

**Código :**

```
var usuario = function (a){
    this.nombres=a;
    this.setEdad = function(value){
        this.edad=value;
    }
    this.setHtml = function(){
        $('#infousuario').html('Nombres:'+ this.nombres + ' Edad:' + this.edad);
    }
};
```

  
**Detalle:** En este código, creamos un objeto llamado **usuario**, el cual recibe un parametro por referencia esto se le puede llamar el constructor del objeto, luego posee una variable llamada nombre que es asignada con el valor por referencia de la variable **a**. Luego declaramos dos metodos **setEdad** y **setHtml**.  
  

  
*   **setEdad** asigna el valor al atributo **edad** de nuestro objeto.  
    
*   **setHtml** nos muestra el objeto en nuestro html utilizando jquery.  
    

  
  

**Código :**

```
$(document).ready(function(){
    u =  new usuario('Freddie');
    u.setEdad(40);
    u.setHtml();
});
```

  
**Detalle:** En este código se ejecutará al cargar la página, se creará un objeto **usuario**, se le asigna una edad de **40** y se llama al método **setHtml** para mostrar el resultado.  
  
Este es un pequeño ejemplo de Programación Orientada a Objetos en Javascript espero que les ayude en algo y que migren sus funciones a la POO.  
  
Saludos