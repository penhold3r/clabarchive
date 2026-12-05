---
title: "Crear matrices en Python utilizando listas"
author: EPadronU
date: 2012-01-09
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 322105
originalUrl: https://www.cristalab.com/tutoriales/crear-matrices-en-python-utilizando-listas-c103122l/
---

El [Curso de Python y Django](https://platzi.com/cursos/python-django/) de Platzi convierte esto en tu profesión, uno de los mejores pagados trabajos del mundo.  
  
A diferencia de lenguajes como **C**, en [Python](https://www.cristalab.com/tags/python/) no resulta _intuitivo_ el proceso de **creación de una matriz**. Este [tutorial](https://www.cristalab.com/tutoriales/) está escrito con el objetivo de brindar una solución a este problema a través de la utilización de listas. A continuación, pongo a su disposición fragmentos de código que yo mismo he escrito y utilizado a la hora de implementar una matriz en mis scripts.  
  
La característica común a los métodos presentado a continuación es que nuestra matriz, llamada apropiadamente _"matriz"_ es una lista de python.  
  
El primer método inserta en _matriz_ **numero\_filas** listas como elementos de ésta. A continuación, para cada lista en _matriz_, son insertados **numero\_columnas** elementos _None_ en cada una de ellas.  

**Código :**

```
# La mas sencilla e intuitiva
matriz = []
for i in range(numero_filas):
    matriz.append([])
    for j in range(numero_columnas):
        matriz[i].append(None)
```

  
  
En este método, _matriz_ hace referencia a una lista con **numero\_filas** elementos _None_, luego se procede a hacer que cada posición de _matriz_ haga referencia a una lista con **numero\_columnas** elementos _None_.  

**Código :**

```
# Menos intuitiva pero mas eficiente
matriz = [None] * numero_filas
for i in range(numero_filas):
    matriz[i] = [None] * numero_columnas
```

  
  
En esta ocación se utiliza una característica muy interesante y poderosa de Python, **listas por comprensión**. Cada elemento de la lista _matriz_ será a su vez una lista de tamaño **numero\_columnas**, generada por la función _range_ de Python. Al iterar **numero\_filas** veces ésta función, nos aseguramos de que _matriz_ tenga **numero\_filas** filas.  

**Código :**

```
# Versión mas compacta
matriz = [range(numero_columnas) for i in range(numero_filas)]

# Variación de la anterior
matriz = [[None] * numero_columnas for i in range(numero_filas)]
```

  
  
Podrías estar tentado a hacer lo siguiente  

**Código :**

```
matriz = [[None] * numero_columnas] * numero_filas
```

  
  
**¡Ésto esta mal!** Python evalúa **una y solo una** vez la expresión que posteriormente será copiada y concatenada _numero\_filas-veces_, es decir, la expresión  

**Código :**

```
[[None] * numero_columnas]
```

  
  
siempre hará referencia a la **misma lista** y en consecuencia al escribir  

**Código :**

```
matriz[i][j] = valor
```

  
  
estaremos modificando **más de una celda** a la vez (porque dichas celdas harán referencia al mismo objeto).