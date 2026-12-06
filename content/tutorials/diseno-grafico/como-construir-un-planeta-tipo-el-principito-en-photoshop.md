---
title: "Cómo construir un planeta tipo 'El Principito' en Photoshop"
author: El Oso Amoroso
date: 2008-06-03
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 66063
originalUrl: https://www.cristalab.com/tutoriales/como-construir-un-planeta-tipo-el-principito-en-photoshop-c56904l/
---

El objetivo de este [tip](https://www.cristalab.com/tips/), es conseguir (con [Photoshop](https://www.cristalab.com/tips/tags/photoshop)) un [Wee Planet](http://elultimoquecierrelapuerta.wordpress.com/2008/01/14/panoramicas-esfericas/), curiosa panorámica 360ºx180º, cuyo resultado final, tiene la apariencia de un planeta en miniatura.  
  
El creador de semejantes obras, es [Alexandre Duret-Lutz](http://www.lrde.epita.fr/~adl/), y se pueden admirar todos sus "Wee Plantets", en [su espacio flickr](http://www.flickr.com/photos/gadl/sets/72157594279945875/)  
  

![](http://cristalab.com/images/tips/photoshop/principito/237122671_31650e0fd3_m.jpg)

  
  

![](http://cristalab.com/images/tips/photoshop/principito/405445243_bcbb9d79cc_m.jpg)

  
  

## Fundamento teórico:

  
Lo primero, es entender el fundamento teórico de lo que vamos a hacer.  
Lo que haremos, es tomar una foto panorámica, y "doblarla", mediante una función matemática llamada "_transformar en coordenadas polares_".  
El resultado, convenientemente tratado, dará el aspecto de un "mini-planeta" como el de [El Principito](https://es.wikipedia.org/wiki/El_Principito).  
  
Es decir, que partiendo de esta imagen:  
  

![](http://cristalab.com/images/tips/photoshop/principito/cc1aui3.jpg)

  
  
La función "_transformar en coordenadas polares_", lo que hace, es tomar una imagen inicial, y doblarla algo así:  
  

![](http://cristalab.com/images/tips/photoshop/principito/cc1bxd4.jpg)

  
  

## Requisitos:

  
Para nuestro trabajo, lo primero, es conseguir una imágen panorámica adecuada para este efecto.  
(hay [muchos](https://www.google.es/search?hl=es&client=firefox-a&rls=org.mozilla%3Aes-ES%3Aofficial&hs=BN1&q=panoramicas+fotos+programa&btnG=Buscar&meta=) programas ([y tutoriales](http://www.emezeta.com/articulos/como-crear-fotos-panoramicas)) con los que puedes construir una panorámica desde una serie de fotos)  
Los requisitos básicos que ha de cumplir son:  

1.  Que el horizonte esté perfectamente horizontal.  
    
2.  Que ambos lados (derecho e izquierdo) tengan formas coincidentes.  
    
3.  Que tenga una proporción ancho/alto adecuada (suele estar bien con un 3:1)  
    
4.  Que tengan buena proporción cielo/tierra (suelen salir bien con 3:1)  
    
5.  Opcionales:
    1.  Que el cielo sea aceptablemente uniforme.  
        
    2.  Que el suelo, no cuente con demasiado detalle.Estas dos cosas, se pueden arreglar sobre el "planeta" terminado.

Es muy raro que la imagen que nos interesa tenga todas estas cualidades, pero no hay nada que el photoshop no pueda arreglar.  
  

## Arreglar la imagen de partida:

  
Comencemos con esta imagen:  
  

![](http://cristalab.com/images/tips/photoshop/principito/cc2ik9.jpg)

  
  
He marcado los problemas que tendremos que arreglar antes de nada.

1.  Eliminamos (herramienta clonar) lo que nos moleste en los bordes, para que coincidan en uno y otro punto. O bien la cortamos para que en ambos extremos la foto tenga los mismos motivos.  
    (recordemos, que la función "_transformar en coordenadas polares_", lo que hará será juntar los extremos "verde y azul", con lo que debemos asegurar que ambos, previamente, sean congruentes)  
    
2.  Para rotar la imagen, y que el horizonte sea perfectamente horizontal, podéis usar los consejos de este (genial) [tip](https://www.cristalab.com/tips/54837/enderezar-una-imagen-automaticamente-en-photoshop) de [Mariux](http://mariux.deviantart.com/)

Ahora tenemos esta imagen:  
  

![](http://cristalab.com/images/tips/photoshop/principito/cc3eq7.jpg)

  
  
Mucho mejor. Pero tenemos que recortarla (herramienta "crop") para que tenga el formato y proporciones deseadas.  
Este paso, es crítico para la forma final.  
Hay que decir, que tomemos la decisión que tomemos en el recorte, nos va a quedar un "mini-planeta", pero en este punto, es en el que definiremos cuánto de grande será; si tendrá mucha tierra y poco cielo; si estará muy estirado, o muy comprimido, etcétera.  
Interviene:

*   La proporción cielo/tierra -> define el tamaño del planeta.  
    
*   La proporción ancho/alto -> define cuánto de comprimidas están las cosas en nuestro planeta.

Para la imagen de nuestro ejemplo, yo he cogido estas proporciones.

*   ancho/alto -> 3.9:1 -> Le doy anchura, porque voy a meter dos edificios grandes.
*   cielo/tierra 1:0.9 -> Le pongo más suelo del habitual, para que aguante los edificios grandes.

Huelga decir, que esto es un criterio plástico.  
  

![](http://cristalab.com/images/tips/photoshop/principito/cc4wo4.jpg)

  
  
quedando:  
  

![](http://cristalab.com/images/tips/photoshop/principito/cc5alz1.jpg)

  
  
Cada uno, fijará estos puntos en función de su gusto artístico, y de los motivos fotografiados.  
  

## Transformación mediante coordenadas polares:

  
Este es el punto clave del proceso.  
\- Primero, se ha de transformar en "cuadrada" la imagen (la función "polar", sólo funciona en imágenes cuadradas).  
Para ello, le damos a la altura de la imagen, lo que esta tiene de ancha.  
(quedándonos algo así de asqueroso)  
  
[

![](http://cristalab.com/images/tips/photoshop/principito/cc5cbn2.jpg)

  
  
](http://cristalab.com/images/tips/photoshop/principito/cc5bhp4.jpg)  
[_(Click para ver cómo se hace esto en photoshop)_](http://cristalab.com/images/tips/photoshop/principito/cc5bhp4.jpg)  
(Es muy importante, advertir que ampliamos el alto; no reducimos el ancho, pues de otra manera, estaríamos "perdiendo información", aunque en el ejemplo, para no poner una imagen demasiado grande, lo haya hecho al revés.)  
  
Y acto seguido, la giramos 180º, quedando así:  
[

![](http://cristalab.com/images/tips/photoshop/principito/cc5ecq9.jpg)

  
  
](http://cristalab.com/images/tips/photoshop/principito/cc5ddy6.jpg)  
[_(Click para ver cómo se hace esto en photoshop)_](http://cristalab.com/images/tips/photoshop/principito/cc5ddy6.jpg)  
  
Por último, se aplica el filtro "Cordenadas polares", que en Photoshop, se encuentra aquí:  
"Menú 'Filtro' > 'Distorsionar' > 'Coordenadas polares' ", con parámetro: "_rectangular a polar_"  
Quedando así:  
[

![](http://cristalab.com/images/tips/photoshop/principito/cc5gry0.jpg)

  
  
](http://cristalab.com/images/tips/photoshop/principito/cc5fjh0.jpg)  
[_(Click para ver cómo se hace esto en photoshop)_](http://cristalab.com/images/tips/photoshop/principito/cc5fjh0.jpg)  
  
_Et voilà!!_  
Ya tenemos nuestro "mini planeta".  
  

## MEJORANDO EL ACABADO:

Sólo nos quedaría, retocarlo (herramienta "clonar"):

*   Limpiar el borde vertical donde se produjo la "unión" de los dos bordes extremos.  
    
*   Limpiar las imperfecciones del suelo (cuanto más irregular fuera el de la imagen partida, más tendremos que retocar; como véis, en el ejemplo, nos queda aún mucho trabajo en este punto)  
    
*   Limpiar o cambiar el fondo (cielo) por uno más "interesante"  
    
*   Arreglar cualquier otra imperfección.  
    
*   Quizá recortar la imagen con forma de "círculo"  
    
*   Quizá rotar el planeta, para que quede mirando a donde interese.

  
  
En mi ejemplo, tras unos cuantos retoques, la cosa quedó así:  
(Hice dos ejemplos, para que veáis la diferencia entre "mucho cielo o poco cielo")  
  
[

![](http://cristalab.com/images/tips/photoshop/principito/ccmunichworld2thmbjv9.jpg)

  
  
](http://cristalab.com/images/tips/photoshop/principito/ccmunichworld2bek7.jpg)[

![](http://cristalab.com/images/tips/photoshop/principito/ccmunichworld1thmbka2.jpg)

  
  
](http://cristalab.com/images/tips/photoshop/principito/ccmunichworld1bme6.jpg)  
_(click en las imagenes, para ver en alta definición)_  
  

## VARIACIONES:

Jugando con los giros, se pueden conseguir curiosos efectos:  
  

## Vista "ojo de pez"

  
Si no se gira 180º la imagen antes de aplicar el filtro de "coordenadas polares", se obtiene esta panorámica:  
  
[

![](http://cristalab.com/images/tips/photoshop/principito/ccmunichbigeyethmbpq7.jpg)

  
  
](http://cristalab.com/images/tips/photoshop/principito/ccmunichbigeyege6.jpg)  
_(click para ver en alta definición)_  
  

## Vista "Salvador Dalí"

  
Si una vez obtenida la panorámica, se vuelve a girar 180º, y se vuelve a aplicar el filtro de "coordenadas polares", se obtienen curiosos efectos como este:  
  
[

![](http://cristalab.com/images/tips/photoshop/principito/zejemplo2ke6.jpg)

  
  
](http://www.flickr.com/photos/dirkpaessler/168766814/in/set-72157594161325852/)  
(by [Dirk Paessler](http://www.flickr.com/photos/dirkpaessler/))  
  

## Vista "Estereográfica"

  
Existen otros tipos de transformaciones matemáticas, que no son la "transformación polar", que dan resultados impresionantes, aunque la manera de obtenerlas, es algo más complicada.  
Por ejemplo, [Seb Przd](http://flickr.com/photos/sbprzd/), juega con transformaciones estereográficas, para conseguir nuevos efectos.  
Para ello, se puede usar el plugin "[MathMap](http://www.complang.tuwien.ac.at/schani/mathmap/)", para [GIMP](http://www.gimp.org/) (ambos gratuitos)  
  
[

![](http://cristalab.com/images/tips/photoshop/principito/136583836b4e94b67c9gs7.jpg)

  
  
](http://flickr.com/photos/sbprzd/136583836/)  
(by [Seb Przd](http://flickr.com/photos/sbprzd/))  
  
**Más:**  
_(ver fuente, en inglés: [\[dirkpaessler.com\]](http://www.dirkpaessler.com/blog/index.php/photographers-tools/2006/09/06/tutorial-create-your-own-planets/))_  
_(más y más Wee Planets, en **Flickr**: [\[by Dirk Paessler\]](http://www.flickr.com/photos/dirkpaessler/sets/72157594161325852/))_