---
title: "Tutorial de Flex Builder 2"
author: Zguillez
date: 2007-04-02
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 234816
originalUrl: https://www.cristalab.com/tutoriales/tutorial-de-flex-builder-2-c216l/
---

Este tutorial pretende ser una guía básica para novatos en [Flex](https://www.cristalab.com/tips/tags/flex), en el que veremos paso a paso cómo publicar una película lo más sencilla posible en ambos formatos.

El primer paso será tener instalado el programa **Flex Builder 2**. Podemos descargarnos una versión de prueba desde la web de Adobe. Utilizaremos **Flex Builder** para publicar películas tanto de Flex como de Apollo.

*   [Descargar una versión de prueba de Flex Builder 2\*](http://www.adobe.com/cfusion/tdrc/index.cfm?product=flex)

![img](/images/tutos/flexapollo/01.jpg)

_Interfaz de Adobe Flex Builder 2.0.1_

### Crear una película nueva en Flex

Para empezar a crear una aplicación de Flex deberemos crear un proyecto nuevo.

*   _**FILE > NEW > Flex Project**_

![img](/images/tutos/flexapollo/02.jpg)

_Proyecto nuevo_

Como tipo de acceso a datos de la aplicación seleccionaremos "**Basic**". Daremos al botón "**Next**" e introduciremos el nombre para el proyecto, para este ejemplo utilizaremos el nombre "**DEMO**". Finalizaremos el proceso clicando en "**Finish**".

![img](/images/tutos/flexapollo/03.jpg)

_Tipo de aplicación_

Una vez creado la carpeta del proyecto veremos que esta aparece en el panel "**Navigator**", y que automáticamente se ha creado el archivo "**DEMO.mxml**" y las carpetas "**bin**" y "**html-template**".

![img](/images/tutos/flexapollo/04.jpg)

_Panel Navigator_

El archivo "**DEMO.mxml**" es nuestro archivo Flex.

![img](/images/tutos/flexapollo/05.jpg)

_Archivo "DEMO.mxml"_

Igual que en programas como **Dreamweaver**, podemos intercambiar entre una vista de **diseño** a una vista del **código**. Si pulsamos en "Source" veremos el código actual consta de la etiqueta XML y de la etiqueta de aplicación Flex (**_<mx:Application></mx:Application>_**)

![img](/images/tutos/flexapollo/06.jpg)

_Código de la aplicación_

Empezaremos a modificar la aplicación dándole unas medidas a la película Teniendo la vista de diseño activa y teniendo el fondo de la película seleccionado, introduciremos en el submenú "**Layout**" del panel "**Flex Properties**" un alto y ancho de película de **150 píxeles**.

![img](/images/tutos/flexapollo/07.jpg)

_Modificar proporciones de la película_

Si visualizamos ahora el código de la película veremos que estos valores se han introducido como parámetros de la etiqueta de la aplicación Flex (_**<mx:Application>**_)

![img](/images/tutos/flexapollo/08.jpg)

_Código de la película_

**Nota:** Una vez tengamos más práctica programando en Flex veremos que estas propiedades de los componentes se pueden asignar a través de un **archivo CSS** externo en lugar de escribirlas como propiedades de las etiquetas.

### Añadir componentes a la película Flex

**Flex Builder** dispone de un panel "**Components**" en el cual encontramos una lista de componentes que podemos utilizar en nuestra película. Para nuestro ejemplo el primer componente que utilizaremos será un **botón simple**.

![img](/images/tutos/flexapollo/09.jpg)

_Componente Botón_

Arrastraremos el componente al lienzo de la película, utilizaremos el submenú "**Layout**" del panel "**Flex Properties**" para darle la posición correcta. Lo colocaremos a **10 píxeles** del fondo y de derecha e izquierda.

![img](/images/tutos/flexapollo/10.jpg)

_Propiedades del botón_

En el submenú "**Common**" le asignaremos un **nombre de instancia** (ID), y le introduciremos el texto que queramos que muestre el botón. Le colocaremos el texto "**Push Me**".

![img](/images/tutos/flexapollo/11.jpg)

_Propiedades del botón_

Si miramos ahora el código de la película veremos que este componente botón se ha añadido como una nueva etiqueta (_**<mx:Button>**_) dentro de la etiqueta de la aplicación _**<mx:Application>**_.

![img](/images/tutos/flexapollo/12.jpg)

_Código de la película_

El siguiente componente a introducir en nuestra película será en componente "Label". A este componente le daremosun **ancho del 100%** y lo **centraremos** tanto horizontal como verticalmente.

![img](/images/tutos/flexapollo/13.jpg)

_Propiedades del campo de texto_

Le introduciremos las propiedades de texto: **Arial, Bold, 18 puntos**.

Y para acabar le asignaremos el **nombre de instancia** "**texto**", y haremos que sea un **texto vacío**.

![img](/images/tutos/flexapollo/14.jpg)

_Propiedades del campo de texto_

### Ejecutar acciones ActionScript 3

Una vez añadidos los componentes vamos a ver como ejecutar acciones en la película.

Seleccionaremos el componente botón, y en el campo "**On click**" introduciremos el nombre de la función de [ActionScript](https://www.cristalab.com/tips/tags/actionscript_3) que queremos ejecutar cuando este botón sea pulsado.

La **función** que queremos ejecutar se llamará "**pushme**"

![img](/images/tutos/flexapollo/15.jpg)

_Acciones para el botón_

**Nota:** Hemos de añadir los paréntesis finales, no sólo el nombre de la función.  
Ej: "pushme()" no "pushme".

Ahora vamos a crear esta función de **actionscript** dentro de nuestra película. Abriremos la vista "**Source**".

Las acciones de **actionscript** en las aplicaciones Flex se escriben en una etiqueta (_**<mx:Script>**_) dentro de la etiqueta de la película (_**<mx:Application>**_) justo antes de las etiquetas de los componentes. Y a su vez a de ir incluida dentro de un nodo **CDATA**.

![img](/images/tutos/flexapollo/16.jpg)

_Código actionscript en Flex_

Aquí escribiremos la función "**pushme()**".

La función que crearemos será una función muy simple que únicamente añadirá el texto "**Oh Yeah!**" al componente de campo de texto "**texto**".

![img](/images/tutos/flexapollo/17.jpg)

_Función pushme();_

### Compilar la película Flex

Para compilar la película y visualizar el resultado clicaremos en el botón "**Run**" situado en el **ToolBar**.

![img](/images/tutos/flexapollo/18.jpg)

_Compilar aplicación_

Una vez publicada la aplicación Flex veremos que en a carpeta "**bin**" situada dentro de la carpeta en la que grabamos nuestro proyecto encontramos tanto el **archivo HTML** como el **archivo SWF** de nuestra aplicación Flex.

![img](/images/tutos/flexapollo/19.jpg)

_Archivos publicados_

Si quieres ampliar más información acerca de Flex puedes acceder a los siguientes tutoriales y contenidos adicionales:

*   [Acceder a bases de datos MySQL con Flex 2](https://www.cristalab.com/tutoriales/204/tutorial-de-flex-2-con-weborb-php-y-acceso-a-base-de-datos)
*   [Creación de componentes para Flex 2](https://www.cristalab.com/tips/32965/como-crear-componentes-en-flex-2)
*   [Tips y trucos de Flex](https://www.cristalab.com/tips/tags/flex)

En la siguiente parte del tutorial. [Aplicaciones de escritorio con Adobe Apollo](https://www.cristalab.com/tutoriales/217/guia-de-adobe-apollo-para-principiantes), aprenderás a crear programas con Flex 2 que funcionen como programas independientes del navegador, para Windows (.exe), Mac y Linux.

[Descargar Archivo](/files/ejemplos/flexapollo/flex_apollo.zip)