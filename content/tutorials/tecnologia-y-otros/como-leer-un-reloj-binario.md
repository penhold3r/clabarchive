---
title: "Cómo leer un reloj binario"
author: Kinduff
date: 2007-08-19
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 108630
originalUrl: https://www.cristalab.com/tutoriales/como-leer-un-reloj-binario-c44263l/
---

Hace tiempo que aparecieron los [relojes binarios](http://www.microsiervos.com/archivo/gadgets/relojes-binarios.html). Aquellos que no sepan que es un [sistema binario](https://es.wikipedia.org/wiki/Binario) la wikipedia nos dice lo siguiente:  
  

El sistema binario, en matemática, es un sistema de numeración en el que los números se representan utilizando solamente las cifras cero y uno (0 y 1).

  
  
Básicamente un número binario se puede representar por cualquier secuencia de bits, que a su vez puede ser representado por cualquier sistema que este solo en dos estados sumamente selectivos.  
  
Las secuencias siguientes de símbolos podrían ser interpretadas todas como el mismo valor binario numérico:  
  

1 0  
| -  
x o  
y n

  
  
Bien ahora ya saben lo basico. Ahora un reloj binario se vera parecido a esto:  
  

![](http://img158.imageshack.us/img158/900/49661253sw4.png)

  
  
Podriamos decir que ahi son las _11:53:37_ pero como sabemos esto?  
Las primeras dos columnas son las que nos representan las **horas**, las segundas los **minutos** y las terceras los **segundos**. Asi:  
  

![](http://img158.imageshack.us/img158/3959/63569631hw7.png)

  
  
Y te preguntaras: "Okay, pero que significan los puntitos?" Y yo te respondo con la siguiente imagen:  
  

![](http://img158.imageshack.us/img158/676/17564301kd9.png)

  
  
Aqui nos muesta que la primera columna (De abajo a arriba) horizontal tiene como valor un 1, la segunda un 2, la tercera un 4 y la quinta un 8. Aprendete eso y lo podras leer sin problemas.  
  
Ahora en la primera columna (vertical) esta en 1 (Encendido) el foco con el valor 1 entonces ya tenemos nuestro primer valor.  
  

1

  
  
En la segunda columna tambien esta encendido el primer foco:  
  

11

  
  
En la tercer columna esta prendido el primero y el cuarto sumando los valores **1+4** nos da **5** y tenemos nuestro tercer valor:  
  

11:5

  
  
En la cuarta y quinta el primero y el segundo sumando **1+2** nos da 3 y tenemos nuestro cuarto y quinto valor:  
  

11:53:3

  
  
Y la sexta columna nos ilumina los primeros 3 focos esto quiere decir que sumamos **1+2+4** y nos da **7** y ya tenemos nuesta hora:  
  

11:53:37

  
  
Bien, tu pensarás que esto es realmente complicado pero no es así. Con la práactica ya no necesitarás sumar ni nada, ya será automático.  
  
Bueno, espero que les haya servido y que aquellos que no sabian leer este tipo de relojes hayan aprendido.  
  

*   Blue Binary Clock Widget para Opera: [link](http://widgets.opera.com/widget/4979)  
    
*   Binary Clock Screensaver para Windows: [link](http://www.adamlyttle.com/view.php?m=28)