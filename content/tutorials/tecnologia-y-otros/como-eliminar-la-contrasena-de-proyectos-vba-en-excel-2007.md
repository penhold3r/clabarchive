---
title: "Cómo eliminar la contraseña de Proyectos VBA en Excel 2007"
author: Blackdragon
date: 2010-02-25
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 186098
originalUrl: https://www.cristalab.com/tutoriales/como-eliminar-la-contrasena-de-proyectos-vba-en-excel-2007-c85050l/
---

A muchas personas nos gusta hacer aplicaciones sencillas en Excel con la ayuda de las macros y formularios, pero si por cosas de la vida has tenido el problema de que conseguiste un archivo de Excel con Macros y deseas modificar los formularios a tu gusto, pero al intentar hacerlo entras al Editor de Visual Basic y al tratar de visualizarlos te encuentras con:  
  

![](https://www.cristalab.com/images/tips/stuff/excelpass/excelpass01.JPG)

  
  
No desesperes, la solución al alcance de tu mano y de una manera fácil y rápida. Cabe aclarar de manera inicial que se recomienda hacer una copia de seguridad del archivo por si acaso.  
Ahora de tener la copia del archivo, seguimos los siguientes pasos:  
  
1\. Abrimos una consola de DOS por medio del comando CMD en la opción Ejecutar del menú Inicio.  
  
2\. En la ventana que se abre tecleamos: **edit /70** y presionamos Enter.  
  

![](https://www.cristalab.com/images/tips/stuff/excelpass/excelpass02.JPG)

  
  
3\. Se abrirá la típica ventana azul de hace años y la cual hace referencia al editor de texto de DOS.  
  

![](https://www.cristalab.com/images/tips/stuff/excelpass/excelpass03.JPG)

  
  
4\. Ahora vamos al menú Archivo y seleccionamos Abrir, y buscamos el archivo que queremos quitarle la contraseña de protección, y nos va a mostrar un montón de símbolos raros en el contenido del archivo.  
  
5\. Luego de tener el archivo abierto, buscamos la opción Buscar en el menú Buscar y en el cuadro de búsqueda escribimos: DPB.  
  

![](https://www.cristalab.com/images/tips/stuff/excelpass/excelpass04.JPG)

  
  
6\. Después de haberlo encontrado, cambiamos la palabra por: DBx , quedando de la forma que muestra la imagen.  
  

![](https://www.cristalab.com/images/tips/stuff/excelpass/excelpass05.JPG)

  
  
7\. Ahora guardamos el archivo y cerramos la ventana de DOS.  
  
8\. Abrimos el archivo de Excel y cuando vamos a habilitar las macros nos sale el siguiente mensaje:  
  

![](https://www.cristalab.com/images/tips/stuff/excelpass/excelpass06.JPG)

  
  
9\. Le decimos que **SI** y para hacer la verificación presionamos **Alt+F11** y nos debe abrir la ventana del proyecto listo para modificar sin necesidad de pedir e ingresar contraseña alguna. ![^^](/foros/images/smiles/icon_miau.gif)  
  
Y Listo, eso es todo... Espero que les haya servido a los que lo necesiten...  
  
Saludos!