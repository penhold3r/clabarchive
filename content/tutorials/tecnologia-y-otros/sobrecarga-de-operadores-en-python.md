---
title: "Sobrecarga de operadores en Python"
author: EPadronU
date: 2012-01-10
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 21503
originalUrl: https://www.cristalab.com/tutoriales/sobrecarga-de-operadores-en-python-c103169l/
---

En la [Programación Orientada a Objetos](https://www.cristalab.com/tags/poo/), la sobrecarga se refiere a la posibilidad de contar con dos o mas funciones con el mismo nombre pero con comportamiento diferentes. La **sobrecarga de operadores** trata básicamente de lo mismo, solo que en el ámbito de los operadores (**+**, **\-**, **\***, **/**, etc).  
  
¿Cuál es la ventaja de contar con esta característica? Para responder esta pregunta deseo mostrarles el siguiente código [Java](https://www.cristalab.com/tags/java/):  

**Código :**

```
/*
 * Supongamos que la clase Matriz existe y que su constructor genera un arreglo
 * bidimensional de enteros, relleno de ceros, es decir, para toda celda de la
 * matriz, matriz[i][j] == 0
 */
 
Matriz mi_matriz = Matriz(10, 20);
Matriz otra_matriz = Matriz(10, 20);
 
/*
 * Para sumar nuestras matrices, tendríamos que invocar al método del objeto
 * de tipo Matriz llamado Sumar
 */
Matriz matriz_suma = mi_matriz.Sumar(otra_matriz);
```

  
Todo bien, pero ¿Y si pudiéramos utilizar el **símbolo suma** (**+**) para realizar la última línea del código anterior? ¿No sería eso genial? Pues, de eso se trata la sobrecarga de operadores y ahora les mostraré como hacerlo en [Python](https://www.cristalab.com/tags/python/).  
  
  
  

## Sobrecarga de operadores – Código de ejemplo

  
  

**Código :**

```
class Matriz(object):
    def __init__(self, numero_filas, numero_columnas):
        self.numero_filas = numero_filas
 
        self.numero_columnas = numero_columnas
 
        # Revisar mi tutorial "Crear matrices en Python utilizando listas"
        # para mas informacion
        self.arreglo = [[0] * numero_columnas for i in range(numero_filas)]
 
    def __add__(self, matriz):
        resultado = Matriz(self.numero_filas, self.numero_columnas)
 
        for i in xrange(self.numero_filas):
            for j in xrange(self.numero_columnas):
                resultado.arreglo[i][j] = self.arreglo[i][j] + matriz.arreglo[i][j]
 
        return resultado
 
# ------------------------------------------------------------------------- Main
 
# Instanciamos nuestras matrices
mi_matriz = Matriz(2, 3)
 
otra_matriz = Matriz(2, 3)
 
# Y las sumamos
matriz_suma = mi_matriz + otra_matriz
```

  
  
  
  

## Funciones y Métodos especiales en Python

  
  
Existen ciertas funciones y métodos que son tratados de manera especial por el intérprete de Python, éstos pueden ser fácilmente reconocidos por comenzar y terminar con dos (**2**) _underscore_ (o piso, tal y como le dicen en mi país, Venezuela).  
  
\_\__nombre\_funcion_\_\_  
  
  
En el código de ejemplo se puede apreciar que la clase _Matriz_ posee dos **métodos especiales**: _\_\_init\_\__ y _\_\_add\_\__. El método _\_\_init\_\__ es el **constructor** de la clase y como todo constructor, éste es llamado al momento de instanciar un objeto.  

**Código :**

```
variable = Clase()    # El método __init__ es invocado de forma implícita
```

  
  
El método _\_\_add\_\__, tal y como adivinaron, es el que hace posible la **sobrecarga del operador suma**. Para Python, la expresión  

**Código :**

```
objeto1 + objeto2
```

  
es equivalente a la sentencia  

**Código :**

```
objeto1.__add__(objeto2)
```

  
  
Ésto es valido para el resto de los operadores, _\_\_mul\_\__ para la multiplicación, _\_\_div\_\__ para la divición, _\_\_pow\_\__ para la potenciación, etc.  
  

Para que el código fuese sencillo, he omitido intencionalmente verificar si las dimensiones de las matrices a sumar coinciden. Si así lo desean pueden hacer ésto a modo de ejercicio.