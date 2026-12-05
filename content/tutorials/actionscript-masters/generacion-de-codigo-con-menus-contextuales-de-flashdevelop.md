---
title: "Generación de código con menús contextuales de FlashDevelop"
author: Zguillez
date: 2009-02-06
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 14820
originalUrl: https://www.cristalab.com/tutoriales/generacion-de-codigo-con-menus-contextuales-de-flashdevelop-c68281l/
---

Hace ya un tiempo escribí un [tip](https://www.cristalab.com/tips/) sobre [FlashDevelop](https://www.cristalab.com/tips/tags/photoshop), concretamente sobre los [Snippets](https://www.cristalab.com/tips/reutilizar-codigo-con-los-snippets-de-flashdevelop-c62382l/). En esta ocasión explicaré el uso de la **generación automática de código** a través de **menús contextuales**. Este es un recurso al igual que los Snippets nos ahorra mucho tiempo a la hora de escribir nuestro código.  

### Veamos su uso:

  
Imaginemos que tenemos una pequeña clase creada:  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_001.png)

  
  
Ahora queremos escribir una función nuevo. Pero no escribiremos todo el código, únicamente escribiremos el nombre de la función. Pulsaremos las teclas **CTRL + SHIFT + 1** y nos aparecerá un menú contextual, en el que podremos seleccionar "**Generate function**".  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_002.png)

  
  
Al seleccionar esta opción se escribirá automáticamente el codigo completo de la función. ![^^](/foros/images/smiles/icon_miau.gif)  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_003.png)

  
  
Ahora nuestra intención será crear una variable. De entrada la escribamos de manera local dentro de la función.  
  
Cuando le estamos definiendo el tipo de variable vemos que se nos despliega otro menú contextual con todas las clases que coinciden con el texto que vamos introduciendo.  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_004.png)

  
  
Si seleccionamos la clase que nos interesa desde el menú contextual, veremos como no solo se define la variable si no que también se escribe el código del import de la clase ![^^](/foros/images/smiles/icon_miau.gif)  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_005.png)

  
  
Colocaremos el cursor sobre el nombre de la variable y volveremos a seleccionar la combinación de teclas **CTRL + SHIFT + 1**. Nos aparecerá la opción "**Promote to class member**".  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_006.png)

  
  
Seleccionándola se nos definirá automáticamente la variable como variable privada de la clase manteniendonos la referencia de la variable dentro de la función.  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_007.png)

  
  
Ahora coloquemos el cursor sobre la definición de la variable y volvamos a pulsar **CTRL + SHIFT + 1**. Nos aparecerán unas opciones para definir los _setters_ y _getters_ de la variable.  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_008.png)

  
  
Con un simple click ya tenemos las funciones set y get escritas. Incluso nos quita el guión bajo en el nombre de la función. ![^^](/foros/images/smiles/icon_miau.gif)  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_009.png)

  
  
Sigamos con la función. Escribiremos un listener al botón. Cuando queramos seleccionar el evento escribiremos directamente el package completo, veremos que en los menús contextuales nos van apareciendo los packages y clases internas, y podremos ir seleccionándolos sin tener que escribir todo el código.  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_010.png)

  
  
Cuando lleguemos a la clase que nos interesa haremos click, y no solo se nos elimina el package completo de la función dejando solo el nombre de la clase si no que también nos escribe automáticamente el import. ![^^](/foros/images/smiles/icon_miau.gif)  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_011.png)

  
  
Acabado de escribir el listener colocaremos el cursor sobre el nombre de la función que hemos definido y pulsaremos **CTRL + SHIFT + 1**. Nos aparecerán varias opciones de creación de la función.  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_012.png)

  
  
Seleccionaremos al que nos interese y ya tenemos escrita automáticamente la función ![^^](/foros/images/smiles/icon_miau.gif)  
  

![](https://www.cristalab.com/images/tips/flashdevelop/contextualcode/cap_013.png)

  
  
Y así podríamos seguir...  
  
Como podemos ver, FlashDevelop facilita mucho el trabajo de los programadores. Si nos fijamos en el código, hay más código escrito automáticamente del que hemos escrito nosotros ![(y)](/foros/images/smiles/icon_thumbs.gif)