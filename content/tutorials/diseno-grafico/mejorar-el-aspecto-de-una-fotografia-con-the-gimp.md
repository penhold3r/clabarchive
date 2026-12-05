---
title: "Mejorar el aspecto de una fotografía con The Gimp"
author: unknown
date: 2008-01-21
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 35489
originalUrl: https://www.cristalab.com/tutoriales/mejorar-el-aspecto-de-una-fotografia-con-the-gimp-c51350l/
---

_La frustración es el sentimiento desagradable en virtud del cual las expectativas del sujeto no se ven satisfechas al no poder conseguir lo pretendido_ ([Wikipedia](https://es.wikipedia.org/wiki/Frustraci%C3%B3n)).  
  
La frustración también puede ser el motor que produce su misma eliminación, tal como me pasó cuando quise darle un mejor aspecto a una fotografía que tenía guardada y no podía.  
  

![](http://firesoft.ws/grs/wp-content/misimg/mejoraraspecto/mejoraraspecto_50p.jpg)

  
Usualmente uso [PaintShopPro Photo XI](https://www.google.com.co/url?sa=t&ct=res&cd=5&url=http%3A%2F%2Fwww.corel.com%2Fservlet%2FSatellite%3Fc%3DProduct_C1%26cid%3D1155872554948%26lc%3Des%26pagename%3Des%252FLayout&ei=hQOSR9nmI5i6zQT5k5GIDg&usg=AFQjCNEGl2g4LrzXSEYBcf0BMZzscI9pTQ&sig2=seJombdUVG0-CjTqpyMlOA) para retocar las fotografías, pero gracias a que mi instalación de [Windows](https://www.cristalab.com/tips/tags/windows) decidió darse unas vacaciones, o sea, ¡Se jodió!, decidí entonces trabajar en [Linux](https://www.cristalab.com/tips/tags/linux) 100% esta semana, y el mejor programa que existe bajo este entorno y que permita retocar fotos es, cómo no, [The Gimp](http://www.gimp.org/).  
  
La foto para realizar el trabajo es de una silla del parque principal de un pueblo llamado [San Luis de Cubarral](http://sanluisdecubarral-meta.gov.co/sitio.shtml), al que en la región todos le decimos por ignorancia cariño simplemente [Cubarral](http://sanluisdecubarral-meta.gov.co/sitio.shtml).  
  
Verán que los enlaces de este [tip](https://www.cristalab.com/tips/) llevan a las imágenes que se corresponden con los sucesivos pasos, por si les hicieran falta.  
  
La versión de The Gimp usada es la 2.4.2 y lo primero será claro, abrir la imagen original **\[[descargar en grande](https://www.cristalab.com/images/tips/gimp/retoque-gimp/sillaoriginal.jpg)\]**:  

  
![](https://www.cristalab.com/images/tips/gimp/retoque-gimp/sillaoriginal_small.jpg)

  
  
Antes de comenzar me gusta agregar un pequeño borde a la imagen de 15 pixeles por cada lado. Para esto se abre el panel [Tamaño del Lienzo](https://www.cristalab.com/images/tips/gimp/retoque-gimp/imagentamlienzo.png) del menú Imagen.  
  
Los valores para _Anchura_ y _Altura_ deben establecerse en 830 y 450 respectivamente. El [candado que aparece al lado debe estar desactivado](https://www.cristalab.com/images/tips/gimp/retoque-gimp/candado.png).  
  
Se oprime el botón **Centro** y luego el botón **Redimensionar**.  
  
El borde ya está agregado, sólo falta unir o aplanar la imagen con el nuevo tamaño desde la opción [Aplanar](https://www.cristalab.com/images/tips/gimp/retoque-gimp/aplanarimagen.png) la imagen del menú **Imagen**.  
  
Se pinta el borde de negro, aunque realmente viene siendo gusto de cada uno, solo pinto de este color porque el rosado no me va.  
  
La manera más cómoda que encontré fue en la ventana principal de The Gimp, seleccionar la herramienta [Selección difusa](https://www.cristalab.com/images/tips/gimp/retoque-gimp/selecciondifusa.png) (U) y dar clic sobre cualquier parte del borde, que de inmediato quedará seleccionado por completo.  
  
Se selecciona la herramienta de [Relleno](https://www.cristalab.com/images/tips/gimp/retoque-gimp/herramientarelleno.png) (Shift + B) y bajo las herramientas de la ventana principal se especifica el color que se impregnará definitivamente en el borde seleccionado para luego dar clic sobre el mismo y cumplir con este requisito. Para eliminar la selección basta con oprimir la secuencia CTRL+Shift+A.  
  
Se ilumina un poco la escena moviendo ligeramente la [curva de color hacia arriba](https://www.cristalab.com/images/tips/gimp/retoque-gimp/valorcurvas.png), lo que se hace abriendo el panel [Curvas](https://www.cristalab.com/images/tips/gimp/retoque-gimp/curvas.png) en el menú **Colores**, haciendo quedar la curva más o menos así:  
  

![](https://www.cristalab.com/images/tips/gimp/retoque-gimp/valorcurvas.png)

  
  
Se agrega un tris de contraste desde el panel **Brillo y Contraste** del menú **Colores**. En mi caso le he puesto un valor de 12 a Contraste y 0 a Brillo.  
  
En el panel [Capas](https://www.cristalab.com/images/tips/gimp/retoque-gimp/panelcapas.png) se duplica la capa actual, se renombra a _Capa difusa_, se le asigna el modo _Pantalla_ (no hay que asustarse si la imagen queda un poco brillante) y se le da una _Opacidad_ de 70 u 80 (este valor termina siendo del gusto de cada uno).  
  
Ahora se le dará a la imagen una apariencia suavizada, como cuando una imagen parece ser parte de un sueño. Simplemente basta con abrir el panel [Desenfoque Gaussiano](https://www.cristalab.com/images/tips/gimp/retoque-gimp/desenfoquegaussiano.png) dentro del menú **Filtros**, submenú [Desenfoque](https://www.cristalab.com/images/tips/gimp/retoque-gimp/menudesenfoquegaussiano.png) y asignar el valor 70 al frente de D. horizontal y D. vertical con el modo IIR seleccionado.  
  
Con la _Capa difusa_ seleccionada, se asigna algo de _Brillo y Contraste_, con los valores [\-38 y 69](https://www.cristalab.com/images/tips/gimp/retoque-gimp/brillo-38contraste69.png) respectivamente.  
  
Nuevamente se abre el panel de _Brillo y Contraste_ pero ahora con la capa _Fondo_ seleccionada y se asignan los valores -19 y 24.  
  
Llegado este punto el resultado es un poco notable y ya es decisión de cada uno cambiar los valores sugeridos o agregar nuevas modificaciones. En este caso, y como para practicar un poco más, se agregará algo de saturación para resaltar un poco más los colores.  
  
Se abre el panel [Tono y Saturación](https://www.cristalab.com/images/tips/gimp/retoque-gimp/tonoysaturacion.png), ubicado en el panel **Colores** y se asigna un valor de [42 a saturación](https://www.cristalab.com/images/tips/gimp/retoque-gimp/saturacion42.png).  
  
Se abre el panel **Curvas** y se modifica ligeramente hacia [abajo la curva de color](https://www.cristalab.com/images/tips/gimp/retoque-gimp/curvahaciaabajo.png), así:  
  

![](https://www.cristalab.com/images/tips/gimp/retoque-gimp/curvahaciaabajo.png)

  
  
Para recuperar un poco la parte superior que se ha perdido por tanto brillo, la _Capa difusa_ debe estar seleccionada y en la ventana principal, se hace uso del [Borrador](https://www.cristalab.com/images/tips/gimp/retoque-gimp/borradorbrochafisusa.png) con una brocha difusa, y se comienza a borrar cuidadosamente sobre las partes muy brillantes, para recuperar esa sección.  
  
Finalmente se difuminan un poco las esquinas para darle un toque más de retrato, aunque igual que todo lo anterior, es opcional y si se está a gusto con el resultado actual se puede dejar tal cual.  
  
En la ventana principal de The Gimp se activa la herramienta [Selección Elíptica](https://www.cristalab.com/images/tips/gimp/retoque-gimp/herramientadeseleccioneliptica.png) y se selecciona una [esquina de tal forma que la elipse ocupe un cuarto de su tamaño sobre la imagen](https://www.cristalab.com/images/tips/gimp/retoque-gimp/esquinaseleccionada.png).  
  
Sólo resta tener un color en degradado que sirva para pintar las esquinas (teniendo especial cuidado que la capa Fondo esté seleccionada), para lo que se abre la pestaña [Degradados](https://www.cristalab.com/images/tips/gimp/retoque-gimp/pestanadegradado.png) (CTRL+G) en la ventana [Capas](https://www.cristalab.com/images/tips/gimp/retoque-gimp/panelcapas.png) (al menos con la configuración por defecto viene ahí). Si no se tiene un degradado que vaya de Negro a transparente, se puede crear oprimiendo el botón [Degradado nuevo](https://www.cristalab.com/images/tips/gimp/retoque-gimp/degradadonuevo.png) en esta misma ventana.  
  
En la nueva ventana se da clic contrario (derecho) sobre el triángulo negro de la derecha y se despliega el menú [Tipo de color derecho](https://www.cristalab.com/images/tips/gimp/retoque-gimp/tipodecolorderecho.png), para finalmente seleccionar Color de frente (transparente). Hecho lo anterior se asigna un nombre y se oprime el botón Guardar en la parte inferior de la nueva ventana.  
  
Por defecto queda seleccionado el color que se acaba de crear, se selecciona entonces la [Herramienta de mezcla](https://www.cristalab.com/images/tips/gimp/retoque-gimp/herramientademezcla.png) (L) y se pinta dentro de la selección de tal forma que pareciera se estuviera [trazando una línea](https://www.cristalab.com/images/tips/gimp/retoque-gimp/trazandodegradado.png), dando de esta manera dirección al degradado que será de tipo Lineal. Se repite este proceso de selección y pintado para las esquinas restantes.  
  
No es más, cualquier sugerencia será bienvenida y si es necesario, adaptada al tutorial.  
  
Descargar **[imagen original](https://www.cristalab.com/images/tips/gimp/retoque-gimp/sillaoriginal.jpg)** e **[imagen final](https://www.cristalab.com/images/tips/gimp/retoque-gimp/silla_tuto_terminada.jpg)** (ambas en grande).  
  
El resultado es este:  
  

  
![](https://www.cristalab.com/images/tips/gimp/retoque-gimp/sillaoriginal_small.jpg)  
![](https://www.cristalab.com/images/tips/gimp/retoque-gimp/silla_tuto_terminada_small.jpg)  

  
  
Hace unos días hice el mismo procedimiento con Paint Shop Pro XI y publiqué el resultado en [Flickr](http://www.flickr.com/photos/gersonm/2192713449/), pero me gusta más la versión hecha en The Gimp.  
  
No sobra decir que todos los valores y el procedimiento como tal dependen de la forma de ver las cosas de cada uno. Aquí el objetivo es conocer una forma de llegar a un resultado que al menos a mi me gusta.