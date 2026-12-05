---
title: "Cómo compilar desde el SDK de Flex 2"
author: Zguillez
date: 2007-04-24
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 29456
originalUrl: https://www.cristalab.com/tutoriales/como-compilar-desde-el-sdk-de-flex-2-c38411l/
---

Cómo ya sabremos, tanto el [SDK](https://es.wikipedia.org/wiki/SDK) de [Flex 2](https://www.cristalab.com/tips/tags/flex) cómo el de [Apollo](https://www.cristalab.com/blog/33654/adobe-apollo-programas-de-escritorio-con-flash-pdf-o-ajax) son gratuitos y nos permiten generar una aplicación totalmente funcional sin necesidad de compilarlas desde [Adobe Flex Builder 2](http://www.adobe.com/es/products/flex/). (lo que nos evita tener que comprar la licencia de dicho programa)  
  
Podemos descargarlas de forma gratuita desde:  
  

*   [Download the free Flex 2 SDK](http://www.adobe.com/cfusion/tdrc/index.cfm?product=flex)  
    
*   [Download the free Apollo SDK](https://www.adobe.com/cfusion/entitlement/index.cfm?e=labs%5Fapollo)

  
  
Ahora bien, al no tener una [API](https://es.wikipedia.org/wiki/Application_Programming_Interface) de desarrollo, tendremos que escribir el código directamente sobre un archivo de texto y compilar la aplicación a través del [Terminal](https://en.wikipedia.org/wiki/Terminal_%28application%29). Para ello únicamente hay que seguir unos sencillos pasos:  
  

*   **Escribir el código en un archivo de texto**. Para este ejemplo he utilizado el mismo código que el del [tutorial de Flex Builder](https://www.cristalab.com/tutoriales/216/tutorial-de-flex-builder-2)

  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/01.jpg)

  

*   **Guardar el archivo de texto con la extensión .mxml**

  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/02.jpg)

  

*   **Abrir el Terminal**. (En PC ventana de MS-DOS)

  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/03.jpg)

  

*   **Escribir la ruta del archivo MXMLC**. (En PC mxmlc.exe) Este archivo está situado dentro de la carpeta BIN, dentro de la carpeta en la que descomprimimos el SDK de Flex. **NOTA**: Podemos seleccionar el archivo y lanzarlo dentro de la ventana del Terminal para que se escriba automáticamente la ruta del fichero.

  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/04.jpg)

  

*   **Dejar un espacio en blanco y escribir la ruta del archivo .MXML**

  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/05.jpg)

  

*   **Ejecutar el comando**. (Pulsar la tecla <enter>)

  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/06.jpg)

  
  
Realizado este proceso se creará el archivo .SWF en la misma carpeta en la que se encontraba el archivo .MXML  
  

![](http://www.cristalab.zguillez.com/temp/tips/sdk/07.jpg)