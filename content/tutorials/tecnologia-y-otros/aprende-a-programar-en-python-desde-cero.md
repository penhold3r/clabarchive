---
title: "Aprende a programar en Python desde cero"
author: Gidrek
date: 2012-01-19
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 46374
originalUrl: https://www.cristalab.com/tutoriales/aprende-a-programar-en-python-desde-cero-c103415l/
---

¡Hola!A partir de hoy voy a iniciar una serie de [tutoriales](https://www.cristalab.com/tutoriales/) en los cuales vamos a **aprender a [programar](https://www.cristalab.com/tags/programacion/) desde cero con [Python](https://www.cristalab.com/tags/python/)**.  
  
¿Por qué python? **Python es un lenguaje muy sencillo de aprender**, pero no por sencillo quiere decir que es un lenguaje para principiantes, no; python es un lenguaje muy potente que se puede utilizar para programar aplicaciones de consola, de escritorio, aplicaciones web, [videojuegos](https://www.cristalab.com/tags/juegos/), etc. Además python es multiplataforma, por lo cual podrás utilizarlo tanto en Mac, [Windows](https://www.cristalab.com/tags/windows/), [Linux](https://www.cristalab.com/tags/linux/), Unix, etc así que no habrá pretexto para no aprenderlo.  
  

![](http://l4c.me/uploads/logo-python-1326987742_full550.png)

  
  

## Instalar Python

  
  
Si utilizas Windows necesito que instales Python en tu máquina, puedes hacerlo en la página web oficial: [](https://python.org)[http://python.org/](https://python.org/)  
  
Si utilizas Linux o Mac ya lo tendrás instalado, por lo cual podremos usarlo desde el principio. También utilizaremos un editor de texto, puede ser sencillo como el bloc de notas de Windows, el gedit, etc, pero también hay algunos editores más avanzados, pero para aprender lo recomendable es que uses uno que resaltee la sintaxis y coloree el código.  
  
Yo en el tutorial usaré Mac y CodeRunner como editor, pero de cualquier forma el código sirve para cualquier plataforma. Una vez que tengas todo listo podremos empezar a programar con python =)  
  
  

## Primeros pasos con Python

  
Si ya tienes todo configurado, entonces manos a la obra. Abre tu editor de texto favorito y escribe lo siguiente:  
  

**Código :**

```
print 1 + 2
```

  
  
Guarda tu programa (si, esa pequeña línea es un programa ) y guárdalo como calc.py (la extensión .py es la extensión que se utiliza en los programas hecho en python). Ahora abre tu terminal o línea de comandos de Windows y hay que correr el programa escribiento python calc.py. Te debe haber aparecido en la pantalla 3. Como puedes ver ya estas programando. ¿No es tán difícil verdad?  
  
  

### Introducción a print

  
¿Qué está pasando en nuestro programa? Estoy seguro que sabes que es lo que hace 1 + 2, básicamente es lo mismo que si hicieramos esto:  
  

**Código :**

```
print 3
```

  
  
Lo que hace print es poner en la pantalla lo que sea que le siga.  
  
  

### Enteros y flotantes

  
En la mayoría de los lenguajes de programación (y python no es la excepción) los números se clasifican en dos grande grupos. Los números enteros, que son aquellos que no tienen punto decimal, y los números flotates, que son aquellos que usan punto decimal.  
  
Aquí algunos ejemplos de números enteros:  
  

  
99  
1000  
\-5  
0  

  
  
Y aquí algunos ejemplos de números flotantes:  
  

  
3.1416  
0.0001  
\-5.389  
8.9  

  
  
En la práctica casi no utilizamos números flotates, se utilizan más que nada en experimentos de física, para gráficos [3D](https://www.cristalab.com/tags/3d/), y otros fines académicos, pero los veremos de vez en cuando.  
  
  

### Aritmética simple

  
Escribe lo siguiente y córrelo.  
  

**Código :**

```
print 1.0 + 2.0
print 2.0 * 3.0
print 5.0 - 8.0
print 9.0 / 2.0
```

  
  
Esto son los resultados que nos muestra Python  
  

  
3.0  
6.0  
\-3.0  
4.5  

  
  
Mmmm, los resultados no son nada del otro mundo, ya nos los esperábamos. Pero ahora intentemos con esto:  
  
  

**Código :**

```
print 1 + 2
print 2 * 3
print 5 - 8
print 9 / 2
```

  
  

  
3  
6  
\-3  
4  

  
  
¿Casi lo mismo no? ¡Excepto por el último resultado! ¿Qué pasó? Lo que sucede es que cuando hacemos operaciones con números flotantes los resultados nos aparecerán como números flotantes, si lo hacemos con enteros el número se redondeará para abajo. Para entender esto usemos un ejercicio mental, supongamos que tenemos $9 para ir al cine y la entrada cuesta $2, ¿cuántas películas puedes ver? 9 / 2 = 4 películas, (no podemos ver 4.5 películas) Como puedes ver es una respuesta correcta, aunque tal vez no es la que esperabas, cuando programas tienes que aprender a pensar en estas cosas para evitarte errores.  
  
Ahora te toca escribir algunos programas por tu cuenta, puedes crear operaciones más complicadas usando los paréntesis.  
  

**Código :**

```
print 5 * (12 + 8 ) - 6
```

  

  
94  

  
  
  

### Ejercicios

  
Escribe un programa que te diga:  
  
¿Cuántas horas tiene un año?  
¿Cuántos minutos tiene una década?  
¿Cuál es tu edad en segundos?  
Ya hemos terminado este primer tutorial, no se te olvide hacer tus tareas para practicar =)