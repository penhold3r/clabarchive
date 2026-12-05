---
title: "Cómo simular efectos de física en 3D Studio Max"
author: JaLeRu
date: 2007-12-17
category: diseno-grafico
categoryName: "Diseño gráfico"
views: 67978
originalUrl: https://www.cristalab.com/tutoriales/como-simular-efectos-de-fisica-en-3d-studio-max-c50054l/
---

En este [Tip](https://www.cristalab.com/tips/) veremos simular física en [3D Studio Max](https://www.google.es/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Fes.wikipedia.org%2Fwiki%2F3D_Studio_Max&ei=nbRnR_fVGqO--QLd0tzfDg&usg=AFQjCNHgyPNdux_Ji3EcXwp8gQFTyABbcQ&sig2=C-pg4ZZCxbbVa2GcpllLBA). Fue hecho en la octava versión de este programa, por lo cual **no aseguro que funcione en versiones anteriores**. Pero haz la prueba en todo caso.  
  
Lo primero que haremos sera crear una caja (box) que la usaremos como suelo, por lo tanto debe abarcar un espacio relevante pero con poca altura. Como suelo también podemos ocupar un plano (plane)  
  
Luego, a cierta altura del suelo colocaremos distintos objetos. Ojala sean cajas y esferas, en mi caso ocupé dos cubos.  
  
Mi escenario quedo de esta forma:  
  

![](https://www.cristalab.com/images/tips/stuff/fisica3dmax/3dmax1.jpg)

  
  
Luego seleccionaremos todos nuestros objetos del escenario para transformarlos en una "Rigid Body Collection".  
  
Esto se puede lograr clickeando el icono de 3 cubos apilados en forma de pirámide que esta en el panel de "reactors" (Normalmente se sitúa arriba o a la izquierda) o desde el menú:  
  

*   **Reactor>Create Object>Rigid Body Collection**  
    (Recuerda de que los objetos deben estar seleccionados)

  
  

![](https://www.cristalab.com/images/tips/stuff/fisica3dmax/3dmax2.jpg)

  
  
Una vez hecho esto debemos darle las propiedades físicas a los objetos.  
En mi caso quiero darles las mismas propiedades a ambos cubos (Aunque podrían ser diferentes)  
Por lo que seleccione a ambos y abrí el Editor de Propiedades.  
  

*   **reactor>Open Property Editor**  
    (o desde el panel reactors)

  
  
En la ventana que me apareció le di la propiedad de:  
  

masa: 10  
Fricción: 0,3 (predeterminado)  
Elasticidad: 0,3 (predeterminado)  
Y además seleccione la opción Bounding Box (en caso de ser una esfera seleccionamos Bounding Sphere)

  
  

![](https://www.cristalab.com/images/tips/stuff/fisica3dmax/3dmax3.jpg)

  
  
Ahora le daremos las propiedades al suelo, clickeamos sobre la caja que simula ser el suelo y le damos las siguiente propiedades en el Editor de Propiedades. Masa 0, Fricción y Elasticidad 0.3, y la opción Bounding Box (En caso de ser un plano Concave Mesh).  
  
Una vez todo esto listo, vamos a:  
  

*   **Reactor > Preview Animation**

  
  
Para ver como se vería nuestra animación.  
Y si es que ya nos gusta vamos a:  
  

*   **Reactor > Create Animation**

  
(Aquí nos advertirá que el proceso es irreversible)  
  
Con algunos cambios de color y un renderizado quedo así:  
  

   

  
  
Pueden crear cosas mucho mejores con un poco de imaginación, como por ejemplo un circuito de domino.  
  
Ojala les sea de ayuda. Suerte ![:wink:](/foros/images/smiles/icon_wink.gif)