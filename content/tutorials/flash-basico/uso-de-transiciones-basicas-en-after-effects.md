---
title: "Uso de transiciones básicas en After Effects"
author: elchininet
date: 2009-06-05
category: flash-basico
categoryName: "Flash Básico"
views: 47639
originalUrl: https://www.cristalab.com/tutoriales/uso-de-transiciones-basicas-en-after-effects-c74104l/
---

Como había comentado anteriormente, nuestra comunidad carece de temas referentes al trabajo con [Adobe After Effects](https://www.cristalab.com/tags/after_effects/) y los pocos que hay están dirigidos a un público de usuarios entendidos en la materia. El siguiente [tip](https://www.cristalab.com/tips/) pasará a formar parte de una serie de artículos que serán realizados con el objetivo de que cualquiera que desee empezar a utilizar [After Effects](https://www.cristalab.com/tags/after_effects/) pueda consultarlos para la comprensión y utilización de sus principales herramientas y métodos de trabajo.  
  
_En el presente [tip](https://www.cristalab.com/tips/) no se explicará el uso ni la ubicación de cada una de las ventanas que componen After Effects, si no conoce estos aspectos del programa sería muy útil comenzar leyendo [Comenzando a trabajar con Adobe After Effects](http://foros.cristalab.com/comenzando-a-trabajar-con-adobe-after-effects-t73914/).  
  
En todo el [tip](https://www.cristalab.com/tips/) utilizaremos las siglas **AE** cada vez que nos vayamos a referir a [After Effects](https://www.cristalab.com/tags/after_effects/), de esta manera será más amena la lectura._  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones01.jpg)

  
  
El principio fundamental de la animación con **AE** es el de interpolar propiedades en una línea de tiempo, de la misma manera que en [Adobe Flash](https://www.cristalab.com/tags/flash/) creamos una interpolación de movimiento a un MovieClip variando una propiedad en el principio y final de la misma, en **AE** interpolaremos también propiedades lo que una mayor cantidad debido al gran número de efectos que el programa posee y que le podemos instalar además.  
  
Para nuestro trabajo comenzaremos creando una nueva composición:  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones02.gif)

  
  
Escogeremos como nombre de la composición "ejemplo", en este caso utilizaremos como ajuste de video [NTSC DV](https://es.wikipedia.org/wiki/DV) y definiremos el tiempo de duración de la composición de 30 segundos.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones03.gif)

  
  
En la pestaña "Advanced" nos aseguraremos que el "Shutter Angle" se encuentre en 360º y presionamos "OK".  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones04.gif)

  
  
Podremos ver en la ventana **Project** como se ha añadido a esta nuestra composición.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones05.gif)

  
  
A la misma vez podemos comprobar cómo la ventana **Timeline** nos informa que estamos trabajando en la composición "ejemplo".  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones06.gif)

  
  
Procedamos entonces a importar un archivo de imagen, basta con dar doble click en la ventana **Project** para que nos abra la ventana de importar, seleccionamos la imagen de nuestro ordenado y presionamos "Abrir"  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones07.gif)

  
  
En mi caso he importado el logo de Cristalab, este se añadirá también a la ventana **Project** junto con nuestra composición "ejemplo"  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones08.gif)

  
  
Para poder animar el logo necesitamos añadirlo a la composición que hemos creado, para hacerlo sólo basta arrastrarlo hacia la parte izquierda de la ventana **Timeline** y soltarlo, automáticamente el layer del logo ocupará toda la extensión de la línea de tiempo de nuestra composición  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones09.gif)

  
  
En la ventana **Composition** tendremos una pequeña referencia de como quedará nuestro archivo importado con respecto a la pantalla  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones10.gif)

  
  
Pasaremos entonces a desplegar todas las propiedades básicas de nuestro layer con el logo.  
  
**(1)** Presionando el pequeño triángulo que queda a la izquierda del nombre del layer se desplegará un nodo **Transform** que si a la vez lo desplegamos nos mostrará las propiedades básicas a transformar.  
  
**(2)** Crearemos un _[keyframe](https://en.wikipedia.org/wiki/Keyframe)_ (fotograma clave) en la propiedad de **Scale** del layer presionando el pequeño ícono con forma de cronómetro junto a esta propiedad.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones11.gif)

  
  
Es importante señalar que el ícono del cronómetro se utiliza solamente para crear el primer keyframe, si después de haber añadido más keyframes se vuelve a presionar su función es borrar todos los que se hayan creado.  
  
Después de haber creado el primer keyframe si se quisiera añadir otro se utilizará este pequeño rombo situado a la izquierda de la propiedad a variar, cada vez que se presione añadirá otro fotograma en el tiempo que esté situada la composición. Las flechas a ambos lados del ícono se utilizarán para ir al siguiente o anterior fotograma clave que se haya creado, de no existir ningún fotograma, dichas flechas permanecerán deshabilitadas.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones12.gif)

  
  
A continuación situaremos la escala de nuestro layer en 0, esto anulará su visibilidad.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones13.gif)

  
  
Como siguiente paso nos moveremos en la línea de tiempo hasta 1 segundo, para lograr esto hay varias maneras, la manera más exacta es presionando sobre el tiempo actual, lo mismo desde la parte inferior de la ventana **Composition** que de la esquina superior izquierda de la ventana **Timeline**  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones14.gif)

  
  
Nos saldrá una pequeña ventana donde podremos cambiar el tiempo a 1 segundo  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones15.gif)

  
  
Aunque la manera más común de moverse en la línea de tiempo es arrastrando el indicador de tiempo **(1)**, hasta el lugar que se desee y para ampliar la línea de tiempo y situar el indicador con más precisión se utiliza el slider situado en la parte inferior de la ventana **(2)**  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones16.gif)

  
  
Cuando nos encontremos exactamente en 1 segundo en la línea de tiempo de nuestra composición **(1)** procederemos a añadir un keyframe en este lugar **(2)**, aunque con sólo variar la propiedad, automáticamente **AE** creará un fotograma clave por nosotros.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones17.gif)

  
  
Variamos la escala del layer a 100  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones18.gif)

  
  
Y probamos nuestra animación, para hacer esto sólo nos dirigimos a la ventana **Preview** y presionamos el botón de **RAM Preview**, **AE** primero guardará en memoria los frames de la animación y luego nos la mostrará.  
  

![](https://www.cristalab.com/images/tips/after-effects/transiciones/transiciones19.gif)

  
  
Prueben variar otras propiedades y combinarlas entre ellas para lograr diferentes efectos.  
  
Más adelante en próximos [tips](https://www.cristalab.com/tips/), profundizaremos un poco más en el tema, mezclando las transiciones básicas con transiciones de filtros.  
  
Espero que les sea útil. ![;)](/foros/images/smiles/icon_wink.gif)