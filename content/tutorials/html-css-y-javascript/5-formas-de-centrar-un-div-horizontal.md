---
title: "5 formas de centrar un DIV horizontal"
author: LeonidasEsteban
date: 2014-03-11
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 150443
originalUrl: https://www.cristalab.com/tutoriales/5-formas-de-centrar-un-div-horizontal-c112945l/
---

La forma de [centrar cajas con CSS](https://www.cristalab.com/tags/css/) depende mucho del _display, position_ y el uso que quieras darle. En este tutorial veremos varias formas de centrar cajas horizontalmente.  
  

## Centrar una caja con tamaño fijo y _display:block_

  
El display:block es un estilo por defecto en muchos tags como _div, article, section, header, footer, aside_ y muchas más etiquetas que formarán la semántica del website.  
  

**Código :**

```
<div class=”box”></div>
```

  

**Código :**

```
.box{
   margin: 0 auto;
   width: 200px;
}
```

  

![](http://clabie.com/uploads/531f6ceb1acca4e911000010_o.png)

  
**Esta es la forma más tradicional de centrar una caja en CSS.**  
  

## Centrar una caja con _display:inline-block_

  
_display:inline-block_ es muy usado para crear cajas con contenido variable y que éstas se apilen una al costado de la otra muy fácilmente. La forma de centrar este tipo de elementos depende de su contenedor padre:  
  

**Código :**

```
<section class=”container” >
    <div class=”box”></div>
</section>
```

  

**Código :**

```
.container{
   text-align:center;
}
.box{
   display: inline-block;
}
```

  

![](http://clabie.com/uploads/531f6d101acca4e911000011_o.png)

  
  

## Centrar una caja con _position:absolute_ y ancho fijo

  
Existen dos opciones que veremos a continuación. Muchas de estas cajas son usadas como overlay o, algún Dios no lo quiera, popup.  
  

### Opción 1

**Código :**

```
<div class=”box”></div>
```

  

**Código :**

```
.box{
   position:absolute;
   margin: 0 auto;
   left: 0;
   right: 0;
   width:200px;
}
```

  

![](http://clabie.com/uploads/531f6d2e1acca4e911000012_o.png)

  
  
Este método tiene problemas de compatibilidad con IE9 o inferiores pero nos recuerda mucho a cómo se centra una caja con display:block, pero si en tu caso necesitas dar un poco más de soporte puedes hacer un par de cálculos y lograr esto:  
  

### Opción 2

**Código :**

```
<div class=”box></div>
```

  

**Código :**

```
.box{
   position:absolute;
   width: 200px;
   left: 50%;
   margin-left: -100px;
}
```

  

![](http://clabie.com/uploads/531f6d541acca4e911000013_o.png)

  
  
Yo sé que tu lo notaste y el truco aquí es colocar un margen negativo igual a la mitad del ancho de nuestra caja.  
  

Podemos hacerlo a la inversa y usar right: 50% y margin-right: -100px pero es totalmente lo mismo y teniendo en cuenta que leemos de izquierda a derecha es más fácil entenderlo así.

  
  

## Centrar una caja con _position:absolute_ y ancho en porcentaje

  
Aún no sé la forma de centrar una caja que varía de tamaño como lo hace una caja con display:inline-block (sólo con css ![:oops:](/foros/images/smiles/icon_redface.gif) ) pero para estas ocasiones podemos usar porcentajes para el ancho del elemento.  
  

**Código :**

```
<div class=”box></div>
```

  

**Código :**

```
.box{
   position:absolute;
   left: 10%;
   right: 10%;
}
```

  

![](http://clabie.com/uploads/531f6d711acca4e911000014_o.png)

  
  
Aquí damos márgenes hacia los dos lados con el mismo valor (10%), lo que hace que el ancho de nuestro .box sea un 80% del viewport.  
  
[Mira el ejemplo completo aquí](http://leonidasesteban.com/ejemplos/centrar-horizontalmente/)  
  
Si quieres seguir aprendiendo sobre técnicas avanzadas de arquitectura de CSS puedes inscribirte al curso de Frontend profesional de Mejorando.la en: [http://mejorando.la/frontend](http://mejorando.la/frontend)