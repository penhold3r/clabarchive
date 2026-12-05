---
title: "Cómo usar la herramienta Spray de Flash CS4"
author: M@U
date: 2008-10-11
category: flash-basico
categoryName: "Flash Básico"
views: 19593
originalUrl: https://www.cristalab.com/tutoriales/como-usar-la-herramienta-spray-de-flash-cs4-c62470l/
---

Experimentando recientemente con la nueva versión de **[Flash](https://www.cristalab.com/tags/flash/)** **[CS4](https://www.cristalab.com/tags/cs4/)**, pude probar de una herramienta nueva, que no entiendo por que si es algo tan básico y con tantas posibilidades de extensión, y si aparece en MS Paint pero que a nadie se le ocurrió incluirla en **[Flash](https://www.cristalab.com/tags/flash/)**. Estoy hablando de la _Herramienta Aerosol/Spray Brush Tool_.  
  

![](https://www.cristalab.com/images/tips/flash/herramienta-spray/herramienta-spray01.png)

  
  
Es por eso que en este **[Tip](https://www.cristalab.com/tips/)** pretendo mostrar su uso básico, el cual tiene un procedimiento un tanto similar al de la **_[Herramienta de Decoración/Deco Tool](https://www.cristalab.com/foros/t62338_como-usar-la-herramienta-deco-effect-de-flash-cs4.html)_**.  
  

## La Herramienta a grandes rasgos

Esta herramienta como su nombre lo deja muy obvio, dispara una cantidad constante personalizable de elementos que por default son lunares oscuros, los cuales pueden tener un tamaño, rotación, y separación entre cada elemento completamente parametrizables! Dando la oportunidad de mantener constante como quieras que actúe la herramienta.  
  
Mejor aún, como dije, funciona de una manera similar a la herramienta **_[Deco Tool](https://www.cristalab.com/foros/t62338_como-usar-la-herramienta-deco-effect-de-flash-cs4.html)_** por lo que también permite agregar y reemplazar el pincel por algún clip de película en la biblioteca.  
  
Pero Hey ! También puedes agregar ActionScript, o **[una animación de tu elección](https://www.cristalab.com/foros/t62348_motion-presets-reusar-animaciones-en-flash-cs4.html)** al clip disparado por la herramienta.  
  

## Probando

  
**NOTA:** Para hacer uso de la herramienta, obviamente necesitaras las versión CS4 de Flash.  
  
  
Primero, como en cualquiera de estos **[Tips](https://www.cristalab.com/tips/)** es necesario crear un documento nuevo de Flash de AS3.  
Ahora, para desquitar un poco el uso de la herramienta, la seleccionamos y la utilizamos, basta con usarla como si fuese un pincel cualquiera.  
  

![](https://www.cristalab.com/images/tips/flash/herramienta-spray/herramienta-spray02.jpg)  
Genial, y fácil... ¿No?

  
  
**NOTA:** Si no la encuentras en la barra de Herramientas de Flash, búscala junto a la _Herramienta Pincel/Brush Tool_, puedes basarte en la imagen del comienzo.  
  
Aunque puedes detenerte aquí, y ser feliz a partir de ahora... Lo mejor será continuar e intentar con utilizar algún MC de tu biblioteca, pero primero hay que crearlo. Yo en mi caso cree uno demasiado simple, pero que cumplirá con su propósito.  
  

![](https://www.cristalab.com/images/tips/flash/herramienta-spray/herramienta-spray03.jpg)

  
  
Eliminamos la pincelada anterior en caso de no haberlo hecho antes, y seleccionamos nuevamente la herramienta. Nos dirigimos al Panel de propiedades y vinculamos nuestro MC a la herramienta.  
  

![](https://www.cristalab.com/images/tips/flash/herramienta-spray/herramienta-spray04.jpg)

  
  
Opcionalmente podemos seleccionar las casillas de _Random Scaling_, _Rotate Symbol_ y _Random Rotation_ y así quedara mucho mejor a mi parecer el resultado final. Mínimo haciéndolo mas improvisado.  
  

![](https://www.cristalab.com/images/tips/flash/herramienta-spray/herramienta-spray05.jpg)

  
  
Finalmente, como ya esta de moda podemos acceder en la biblioteca hasta nuestro MC, y agregar un poco de actionScript, o utilizar **[algunas animaciones](https://www.cristalab.com/foros/t62348_motion-presets-reusar-animaciones-en-flash-cs4.html)** para hacerlo lucir un poco mas. Por ejemplo:  
  
Agregando una nueva capa, con un único fotograma al comienzo mas el siguiente código:  
  

**Código :**

```
import fl.transitions.*;
import fl.transitions.easing.*;
//
var randomPlay:Number = Math.round(Math.random()*1);
if(randomPlay < 1){randomPlay = 1; this.play();}else{
var alfa:Tween = new Tween(this, \"alpha\", Regular.easeIn, 1, (Math.random()*1), 25, false);
stop(); delete this;}
```

  
  
Y además, a partir de ahí un par de interpolaciones de tu agrado, en mi caso elegí _Pulse_.  
  

![](https://www.cristalab.com/images/tips/flash/herramienta-spray/herramienta-spray06.jpg)

  
  
**NOTA:** El código, por su Localización en la línea de tiempo, únicamente va a hacer un random entre el **1**, y el **0**, luego únicamente si el valor obtenido es cero reproduce la animación la cual llega nuevamente aquí. En caso de que el valor obtenido sea 1, detiene su dramático movimiento. Tarde o temprano todas terminarán detenidas.  
  
Finalmente, pruebas la película y observas el resultado. He aquí la reseña sobre esta herramienta!  
  

     
  
He aquí el resultado con el AS agregado. **Click para reiniciar** !

  
  

## Detalles a Considerar

Si estas utilizando la herramienta para crear muchos MCs, o en su defecto demasiado complejos se incrementara obviamente el peso además de que se ralentizará tu espacio de trabajo. Recomiendo usarla con prudencia!