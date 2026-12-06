---
title: "Distintos materiales a un objeto en 3D Studio Max"
author: CarlosRuminott
date: 2008-05-07
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 106317
originalUrl: https://www.cristalab.com/tutoriales/distintos-materiales-a-un-objeto-en-3d-studio-max-c55831l/
---

En este [tip](https://www.cristalab.com/tips/) les mostrare **como colocar materiales a distintas partes de un objeto**, con la utilización de _Multi/Sub-Object_.  
  
  
  

## Pasos a realizar

  
Lo primero que haremos sera realizar un cubo, denles las medidas que quieran, en mi caso le di 50 en ancho, largo y alto. Lo que mas nos importa para este [tip](https://www.cristalab.com/tips/), es la cantidad de segmento que tendrá nuestro cubo ya que nos servirá para mas adelante, yo en el ejemplo coloque cuatro segmentos en alto, ancho y alto.  
  
  
  
Una ves realizado el cubo, lo convertimos a polieditable (clic derecho sobre objeto):  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/1convierteeditabletb8.jpg)

  
  
  
Luego presionamos la tecla **M** y nos aparece la ventana del editor de materiales, pinchamos un botón que dice **standard** y nos aparecerá otra ventana que es el buscador de materiales/mapas, denle doble clic a **Multi/Sub-Object**  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/2multisubobjectchicocj0.jpg)

  
  
Les aparecerá un cartel con dos opciones:  

  

*   descartar material antiguo  
    
*   mantener el material usado como sub-material  
    

  

  
Esto aparece por si tuvieras anteriormente un material implementado, elige la opción que quieras que no afectara el objeto, ya que todavía no le implementamos nada. ![^^](/foros/images/smiles/icon_miau.gif)  
  
Luego aparecerá una serie de IDs de materiales en cuales podemos colocarle nombre, cambiarle el color del material, agregarle un bitmap y un montón de opciones mas.  
  
Esto es lo que haremos:  

*   Primer ID, le cambiaremos el color  
    
*   Segundo ID, le cambiaremos algunos parametros, como la opacidad, brillo y el nivel especular  
    
*   Tercer ID, le agregaremos un bitmap  
    

  
  
  

### Primer ID:

  
  
Es tan simple como presionar aquí:  
![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/3cambiacolorls9.jpg)  
Y aparecerá el selector de color, seleccionan un color y cierran (yo elegí el color rojo).  
  

### Segundo ID:

  
  
Presionamos el botón con la inscripción **“material #número (standard)”** para ingresar en los parámetros del material, realizamos los cambios en la opacidad, brillo y el nivel especular:  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/4cambiaparametrosuf6.jpg)

  
  
Para volver al la sección del Multi/Sub-Object presionen la flecha que se encuentra encima del botón standard.  
  

### Tercer ID:

  
  
Realizamos lo mismo que en el anterior, pero en ves de modificar los parámetros abrimos el desplegable **Maps**, buscamos la opción **Diffuse Color** y presionamos el botón _none_, se no abrirá una nueva ventana donde seleccionaremos _Bitmap_  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/5seleccionbitmapchicoco3.jpg)

  
  
  
  
Al seleccionar ésta ultima aparece una ventana para buscar una imagen, en mi caso busque la de mi avatar.  
  
Así nos quedara el editor:  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/6comoquedarr3.jpg)

  
  
Ahora asignamos el material al cubo, ya sea con el botón de asignar material ![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/7botonyn5.jpg) o arrastrando desde el previsualizador hacia el objeto.  
  
Lo intresante del **Multi/Sub-Object** es que al dar la posibilidad de crear distintos materiales por ID, estos pueden ser asignados a los ID de los polígonos del objeto, esto quiere decir que podremos asignar materiales a distintas partes del objeto.  
  
Selecciona el cubo si no esta seleccionado, ve al stack y despliega **Editable Poly**, selecciona _Polygon_ y busca en el menú de abajo **Polygon Properties**  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/8polygonpropertiesiv1.jpg)

  
  
Luego selecciona todos lo polígonos del cubo y en **Polygon Properties:** _Set ID_ coloca el número 1, da enter y se asignara el material del ID 1(en este caso el color rojo) a todos los poligonos. Has la prueba y selecciona distintos polígonos del cubo, y en _Set ID_ coloca el numero 2 o 3.  
  
Puede ser que al asignar los materiales no se vean en el objeto, pero si hacen el render (F9), sí se ven ![:D](/foros/images/smiles/icon_sunrise.gif) .  
  

![](https://www.cristalab.com/images/tips/3dmax/distintos-materiales/9finalsu9.jpg)

  
  
En el ejemplo coloque una esfera dentro del cubo para que apreciaran la opacidad de los polígonos.  
  
Hagan sus pruebas, obviamente se pueden hacer muchas mas cosas que aquí no muestro, por que el tip se haría interminable. ![:P](/foros/images/smiles/icon_razz.gif)  
  
  
**Quizás también te interese:**  

*   [Cómo simular efectos de física en 3d Studio Max](https://www.cristalab.com/tips/50054/como-simular-efectos-de-fisica-en-3d-studio-max)  
    
*   [Plugin para crear objetos 3D en Photoshop](https://www.cristalab.com/tips/45769/plugin-para-crear-objetos-3d-en-photoshop)