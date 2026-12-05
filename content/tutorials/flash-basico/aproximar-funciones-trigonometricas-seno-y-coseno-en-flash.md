---
title: "Aproximar funciones trigonométricas seno y coseno en Flash"
author: HernanRivas
date: 2007-07-27
category: flash-basico
categoryName: "Flash Básico"
views: 58785
originalUrl: https://www.cristalab.com/tutoriales/aproximar-funciones-trigonometricas-seno-y-coseno-en-flash-c43144l/
---

Extendiendo un poco el tema de aproximar funciones matemáticas complejas que comencé en [éste post](https://www.cristalab.com/foros/t42112.html). Agrego ahora un modo de aproximar las funciones seno y coseno que encontré en Internet.  
  
Antes de empezar, quiero aclarar que la información la tomé de [éste post](http://lab.polygonal.de/2007/07/18/fast-and-accurate-sinecosine-approximation/) de la página [Polygonal Labs](http://lab.polygonal.de/), que a su vez encontró la información en [éste post](http://www.devmaster.net/forums/showthread.php?t=5784).  
  
Luego de aclarado eso, vamos a lo verdaderamente interesante.  
  
Quizá lo primero que se nos ocurre para aproximar una función cualquiera (trigonométricas incluidas) es usar una serie de Taylor (recuerdo haberlo intentado).  
  
El problema es que la fórmula es algo complicada y sólo aproxima correctamente cerca del origen (ya que centramos Taylor en 0, por practicidad)  
  

![](https://www.cristalab.com/images/tips/actionscript/aprox-seno-coseno/taylor.jpg)

  
  
En el ejemplo, se puede ver el seno en verde y el polinomio de Taylor de grado 4 en rojo.  
  
Si hacemos un Zoom, vemos como se comporta fantásticamente hasta π/2 para luego desviarse.  
  

![](https://www.cristalab.com/images/tips/actionscript/aprox-seno-coseno/taylor_zoom.jpg)

  
  
Por supuesto, podríamos tomar Taylor de un mayor órden, pero la idea es hacer las cuentas lo más cortas posibles.  
  
Entonces, es cuando la genialidad surge. Por si no lo habían notado, la función seno en un período se parece a una parábola. Donde:  
  
**a = 0  
b = 4/π  
c = -4/π^2**  
  

![](https://www.cristalab.com/images/tips/actionscript/aprox-seno-coseno/parabola.jpg)

  
  
Pero no es una gran aproximación, incluso, es obvio que es aún peor que usar Taylor.  
  
En éste punto vale aclarar que cuando necesitamos valores negativos, podemos invertir la parábola  
  

![](https://www.cristalab.com/images/tips/actionscript/aprox-seno-coseno/abs.jpg)

  
  
Bien, continuando con lo anterior, vamos a buscar una solución al problema de la falta de calidad. Para solucionarlo, observamos que el error es siempre por exceso (es decir, que los valores son mayores o iguales a los verdaderos). Entonces, buscamos una función cuyo error sea por defecto (es decir, valores menores), teniendo cuidado en que sea correcto el valor en 0, π/2 y π  
  

![](https://www.cristalab.com/images/tips/actionscript/aprox-seno-coseno/squared.jpg)

  
  
Podemos observar que el módulo del error es mayor al de la aproximación anterior.  
  
Bueno, promediamos ambos valores y obtenemos una aproximación aún mejor. Es más, la aproximación es casi perfecta.  
  

![](https://www.cristalab.com/images/tips/actionscript/aprox-seno-coseno//average.jpg)

  
  
Sólo falta aclarar que las ecuaciones para el coseno son bastante parecidas (apenas un poco más complejas) a las del seno.  
  
Pero basta de teoría. El código sería el siguiente (para la primer aproximación, 14 veces más rápida):  

**Código :**

```
// Mantenemos el ángulo entre -π  y π
if (x < -3.14159265) {
    x += 6.28318531;
} else if (x >  3.14159265) {
    x -= 6.28318531;
}
// Obtenemos el seno
if (x < 0) {
    sin = 1.27323954 * x + .405284735 * x * x;
} else {
    sin = 1.27323954 * x - 0.405284735 * x * x;
}
// Obtenemos el coseno
x += 1.57079632;
if (x >  3.14159265) {
    x -= 6.28318531;
}
if (x < 0) {
    cos = 1.27323954 * x + 0.405284735 * x * x
} else {
    cos = 1.27323954 * x - 0.405284735 * x * x;
}
}
```

  
  
Para la segunda aproximación (más precisa, pero 8 veces más rápida):  
  

**Código :**

```
// Mantenemos el ángulo entre -π  y π
if (x < -3.14159265) {
    x += 6.28318531;
} else if (x >  3.14159265) {
    x -= 6.28318531;
}
// Obtenemos el seno
if (x < 0) {
    sin = 1.27323954 * x + .405284735 * x * x;
    if (sin < 0) {
        sin = .225 * (sin *-sin - sin) + sin;
    } else {
        sin = .225 * (sin * sin - sin) + sin;
    }
} else {
    sin = 1.27323954 * x - 0.405284735 * x * x;
    if (sin < 0) {
        sin = .225 * (sin *-sin - sin) + sin;
    } else {
        sin = .225 * (sin * sin - sin) + sin;
    }
}
// Obtenemos el coseno
x += 1.57079632;
if (x >  3.14159265) {
        x -= 6.28318531;
    }
if (x < 0) {
    cos = 1.27323954 * x + 0.405284735 * x * x
    if (cos < 0) {
        cos = .225 * (cos *-cos - cos) + cos;
    } else {
        cos = .225 * (cos * cos - cos) + cos;
    }
} else {
    cos = 1.27323954 * x - 0.405284735 * x * x;
    if (cos < 0)
        cos = .225 * (cos *-cos - cos) + cos;
    else
        cos = .225 * (cos * cos - cos) + cos;
}
```

  
  
Aclaro que no ubicamos el código en una función ya que consume importantes recursos.  
  
Eso es todo, espero les sirva.