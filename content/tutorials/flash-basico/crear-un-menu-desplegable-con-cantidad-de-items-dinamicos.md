---
title: "Crear un menú desplegable con cantidad de items dinamicos"
author: hRod
date: 2005-04-06
category: flash-basico
categoryName: "Flash Básico"
views: 524518
originalUrl: https://www.cristalab.com/tutoriales/crear-un-menu-desplegable-con-cantidad-de-items-dinamicos-c92l/
---

Este tutorial tratará la personalización de un menú desplegable de ítems y labels (etiquetas) dinámicas, con la posibilidad de adecuar la cantidad de ítems a tu necesidad (de 1 a 10 ítems). También veremos como cambiar su aspecto visual.

       

**Requisitos para su personalización**  

*   El menú solo funciona en Flash MX 2004
*   Conocimientos básico del entorno Flash MX 2004
*   Conocimientos básicos de ActionScript
*   Descargar los archivos de ejemplo del tutorial, claro!

> _**Nota:** sigue paso a paso este tutorial para su correcto funcionamiento_

**Como funciona el menú?**  

Explicaremos superficialmente su funcionamiento, en la película báse hay un botón (botón principal) que importa de la biblioteca el menú, nos valdremos de la propiedad \_visible para mostrar la cantidad de ítems que deseamos, por medio de una función del archivo “items.as” externo.

  
**Personalización**  

Luego de descargar el archivo y descomprimirlo encontraras en la carpeta dos archivos uno .fla y otro .as.

> _**Nota:** Es importante que el archivo items.as siempre comparta carpeta con la película en la que este el menú._

**Personalización de cantidad de ítems**  

En el archivo .fla clickea en el primer frame de la capa “Nº de ítems”, abre el panel de acciones y allí cambia el numero de la función por el numero de ítems que necesites.

![](/images/tutos/desplegable/numero_de_items.jpg)

**Personalización de lábels (etiquetas) de botones.**  

En el archivo .fla clickea en el primer frame de la capa “as”, abre el panel de acciones y en la línea 14 cambia los nombre de cada botón por los que gustes, recuerda … entre comillas.

> _**Nota:** no hace falta borrar los labels que no uses_

**Personalización de Acciones de los botones**  

En el archivo .fla clickea en el primer frame de la capa “as”, abre el panel de acciones y en la línea 30 puedes agregar las acciones que desees a cada botón.

> _**Nota:** no hace falta borrar las acciones de botón que no uses_

**Personalización gráfica del menú**  

El menú funciona con un único botón base, por lo que se puede adecuar gráficamente de una manera sencilla, en el archivo .fla abres la biblioteca y haces doble click en “botonBase\_btn”, allí podrás editar el botón a tu gusto (color, diseño, etc), y el menú tomará el aspecto de ese botón.

> _**Importante:** al editar el botón respeta sus medidas ya que de eso depende que se despliegue o que se oculte el menú._

![](/images/tutos/desplegable/boton.jpg)

  
**Para terminar**  

En el escenario encontraras un rectángulo (el botón principal que desplegará el menú), solo lo tienes que posicionar donde quieras que se despliegue el menú y apretar Ctrl+Enter (probar película) … y listo ya tienes tu menú desplegable personalizado.

Bye! ;)  

Si tienes dudas o preguntas, puedes dejarlas en nuestros [FOROS](https://www.cristalab.com/foros/) y allí te ayudarán.

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/desplegable/desplegable.zip)