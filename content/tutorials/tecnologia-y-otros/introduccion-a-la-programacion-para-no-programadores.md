---
title: "Introducción a la programación para no programadores"
author: antonionavajas
date: 2011-08-26
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 31439
originalUrl: https://www.cristalab.com/tutoriales/introduccion-a-la-programacion-para-no-programadores-c100140l/
---

Este artículo está dirigido para aquellos que sin experiencia previa quieren empezar a programar. El primer paso que debes dar para empezar a programar es pensar como un _ninja del código_. Lo conseguirás si empiezas a ver cualquier tarea diaria como una aplicación.  
  

![](http://l4c.me/uploads/piensa-en-programador-1314351889_full550.jpg)

  
  

## Programación de una actividad común

  
Piensa en una actividad común. Por ejemplo comprar una lata de refresco en una [máquina de vending](https://es.wikipedia.org/wiki/Vending).  
  
El precio de cada lata está definido desde el principio, por tanto es **una constante**. Digamos que el precio es de 1€.  
  

**Código :**

```
constante precioRefresco = 1
```

  
  
Por otro lado según vayas metiendo monedas el dinero introducido va cambiando. A esto lo llamaremos variable. El valor inicial de esta variable será 0, porque no habrás introducido nada.  
  

**Código :**

```
variable dineroIntroducido = 0
```

  
  
La máquina no te va a dar un refresco hasta que no introduzcas el dinero suficiente. Debe realizar una y otra vez la función de comprobar si el _dineroIntroducido_ es igual o mayor al _precioRefresco_ para darte la lata. Esto se consigue **mediante un bucle**:  
  

**Código :**

```
Repetir 
   comprobarDinero()
hasta que comprobarDinero sea verdadero
```

  
  
La máquina realizará la actividad de _comprobarDinero_ hasta que esta sea cierta. Pero ¿qué es _comprobarDinero_? Es una **función**. Las funciones realizan las actividades de la máquina cada vez que las usamos o como se dice en programación, **llamamos la función**. Veamos que pasa cuando llamamos a la función _comprobarDinero_:  
  

**Código :**

```
funcion comprobarDinero
   si dineroIntroducido es mayor o igual a precioRefresco
      entonces comprobarDinero es verdadero
   si no
      entonces comprobarDinero es falso
   final de la condicion
final de la funcion
```

  
  
Como ves, la función devuelve un valor [booleano](https://es.wikipedia.org/wiki/Tipo_de_dato_l%C3%B3gico) verdadero o falso según una condición. Esto en [programación](https://www.cristalab.com/tags/programacion/) se llaman **condicionales**.  
  
Veamos como va quedando nuestro código:  
  

**Código :**

```
constante precioRefresco = 1
variable dineroIntroducido = 0

funcion vending
   Repetir 
      introducirDinero(nuevaMoneda)
      comprobarDinero()
   hasta que comprobarDinero sea verdadero
final de la funcion

funcion comprobarDinero
   si dineroIntroducido es mayor o igual a precioRefresco
      entonces comprobarDinero es verdadero
   si no
      entonces comprobarDinero es falso
   final de la condicion
final de la funcion

funcion introducirDinero
    dineroIntroducido es igual a dineroIntrodicido más nuevaMoneda
final de la funcion
```

  
  
Hemos introducido unos cambios en el código. Por un lado verás que hemos metido la actividad básica de la máquina en una función llamada **vending**. Después hemos incluido una nueva función **introducirDinero**, que realiza la actividad de recoger el dinero. Le estamos **pasando un parámetro** llamado _nuevaMoneda_ que es la moneda que hemos introducido. Dentro de la función le añadimos a _dineroIntroducido_ el valor de _nuevaMoneda_ usando "es igual" y "más", que en programación se llamarían **operadores**.  
  
Por último, cuando el _dineroIntroducido_ fuese suficiente, nuestra máquina debería darte la lata de refresco. Para ello creamos una nueva función _darRefresco_ cuando nuestra condición de llegar a la cantidad de _precioRefresco_.  
  
Nuestra "aplicación cotidiana" quedaría así:  
  

**Código :**

```
funcion vending
   Repetir 
      introducirDinero(nuevaMoneda)
      comprobarDinero()
   hasta que comprobarDinero sea verdadero
   darRefresco()
final de la funcion

funcion comprobarDinero
   si dineroIntroducido es mayor o igual a precioRefresco
      entonces comprobarDinero es verdadero
   si no
      entonces comprobarDinero es falso
   final de la condicion
final de la funcion

funcion introducirDinero
    dineroIntroducido es igual a dineroIntrodicido más nuevaMoneda
final de la funcion

funcion darRefresco
    // Aquí iría todo aquello que tiene que hacer la máquina para darte la lata de refresco
final de la funcion
```

  
  

![](http://l4c.me/uploads/vending-large-1314352050_full550.jpeg)Cualquier tarea cotidiana esconde un divertido reto si pensamos desde la perspectiva de un programador

  
  

## ¿Para qué demonios sirve todo esto?

  
Lo que has visto es extrapolable a cualquier lenguaje de [programación](https://www.cristalab.com/tags/programacion/). Cada lenguaje tiene diferente sintaxis y tipos de funciones, operadores, condiciones, bucles, variables, constantes... pero estos conceptos aquí son comunes a todos y **ahora los conoces y entiendes**.  
  

## Una última recomendación

  
Prueba a realizar esto mismo con otras tareas diarias o completa esta (por ejemplo piensa como funcionarían los botones para seleccionar cada refresco). Con práctica esta forma de pensar se convierte en un mecanismo automático en tu cerebro. A partir de ahí elige un lenguaje de programación y empieza a aprenderlo. [Aquí tenéis gran cantidad de tutoriales y artículos para empezar](https://www.cristalab.com/tags/programacion/), [un curso para aprender programación orientada a objetos](https://www.cristalab.com/programacion-orientada-objetos/) y [miles de dudas resueltas en los foros](http://foros.cristalab.com/).