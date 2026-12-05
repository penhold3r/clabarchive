---
title: "Introducción a Python"
author: JaLeRu
date: 2008-01-28
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 24719
originalUrl: https://www.cristalab.com/tutoriales/introduccion-a-python-c51723l/
---

Hoy estuve leyendo algunas cosas sobre [Python](https://es.wikipedia.org/wiki/Python), por lo cual quise compartirlo con ustedes.  
  
Python es bastante simple de entender, así que creo que no les costara seguir este [tip](https://www.cristalab.com/tips/).  
  
_**Advertencia:** Para leer este [Tip](https://www.cristalab.com/tips/) deberás saber términos básicos de programación.  
Como son las variables, las cadenas, las funciones, entre otras._  

### Comenzando:

  
Vamos a la terminal y escribamos:  

**Código :**

```
python
```

  
  
Aquí nos debería aparecer algo como lo siguiente:  

**Código :**

```
Python 2.5.1 (r251:54863, Oct  5 2007, 13:36:32) 
[GCC 4.1.3 20070929 (prerelease) (Ubuntu 4.1.2-16ubuntu2)] on linux2
Type "help", "copyright", "credits" or "license" for more information.
>>>
```

  
En caso contrario, no tenemos instalado lo necesario para programar en phyton. [(Busca en google como instalarlo)](https://www.google.cl/search?hl=es&q=python+instalar+en+linux&btnG=Buscar+con+Google&meta=)  
  
Si no tuviste problema, podemos comenzar.  
  

### Variables:

  
Para crear una variable solo debemos escribir su nombre seguido de su valor:  

**Código :**

```
a= 1
```

  
Y para mostrar en pantalla su valor, solo debemos escribir su nombre.  

**Código :**

```
>>> a
1
```

(Así es como se veria nuestro pantalla aproximadamente)  
  
Podemos sumarlas (+) , restalar (-) , dividirlas (/) y multiplicarlas (\*) .  
Ejemplo:  
creamos dos variables nuevas, para luego hacer algunos calculos.  

**Código :**

```
b=4
c=3
a=b*c
b/=2
c-=b
```

  
  
Ahora nuestras variables tendrán los valores de  

**Código :**

```
a=12 b=2 c=1
```

  
  
si escribimos a+b, nos devolverá la suma, pero sin ejecutar ningún cambio en nada.  
  
La variables, también pueden contener cadenas de texto:  

**Código :**

```
>>> a="Un texto"
>>>a
'Un texto'
```

  
Pero, no podemos sumarle numero luego, ya que nos devolverá error.  

**Código :**

```
>>> a+=1
Traceback (most recent call last):
  File "<stdin>", line 1, in <module>
TypeError: cannot concatenate 'str' and 'int' objects
>>>
```

  
  
Pero, si podemos sumarle otro cadena de texto.  

**Código :**

```
a="Hola "
b="Mundo"
c=a+b
```

  
Si vemos el valor de c, sera "Hola Mundo"  
  
La verdad, no se bien como se llama esto, pero yo le llamo "Empaquetado"  
donde en una variable, empaquetamos mas de una para luego separarla en varias.  
**Pero no es un Array.  
**  
ejemplo:  

**Código :**

```
a="Texto",1,2,"Otro Mas"
```

  
con esto a la variable a, le empaquetamos 4 valores en ella.  
Y para separar estos valores en distintas variables usamos.  

**Código :**

```
texto,numero1,numero2,texto2=a
```

Con esto las variables quedaran así:  
texto="Texto"  
numero1=1  
numero2=2  
texto2="Otro Mas"  
  
Como se vería la pantalla:  

**Código :**

```
>>> a="Texto",1,2,"Otro Mas"
>>> texto,numero1,numero2,texto2=a
>>> texto
'Texto'
>>> numero1
1
>>> numero2
2
>>> texto2
'Otro Mas'
>>> a
('Texto', 1, 2, 'Otro Mas')
>>>
```

  
  
Ok, hasta aquí sera suficiente por hoy. Otro día escribiré una segunda parte donde entraremos en otros temas.  
[Por mientras busca en google y aprende mucho más.](https://www.google.cl/search?hl=es&q=python+tutorial&btnG=Buscar&meta=)