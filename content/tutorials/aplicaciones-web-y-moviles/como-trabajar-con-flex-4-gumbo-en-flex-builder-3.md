---
title: "Cómo trabajar con Flex 4 Gumbo en Flex Builder 3"
author: eldervaz
date: 2009-01-18
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 22302
originalUrl: https://www.cristalab.com/tutoriales/como-trabajar-con-flex-4-gumbo-en-flex-builder-3-c67233l/
---

Como ya [todos](http://foros.cristalab.com/flex-4-en-desarrollo-t58714/) [sabemos](http://www.madeinflex.com/2008/07/21/flex-4-gumbo-preview), [Gumbo](http://labs.adobe.com/wiki/index.php/Gumbo) es la nueva versión de [Flex](https://www.cristalab.com/tags/flex/) que Adobe está desarrollando y que por ahora, sólo podemos trabajar con el [SDK 4](http://opensource.adobe.com/wiki/display/flexsdk/Download+Flex+4) que existe en los [labs de Adobe](http://labs.adobe.com). En este [tip](https://www.cristalab.com/tips/), veremos los pasos necesarios para usar las nuevas ventajas que nos trae [Gumbo](http://livedocs.adobe.com/flex/gumbo/langref/), y para eso configuraremos Flex 3 con el SDK 4.  
  
Es obvio que tenemos que tener Flex 3 instalado, y ya sabemos que es [gratis](https://www.cristalab.com/blog/descarga-adobe-flex-builder-3-gratis-y-legal-c53945l/)!!!. Luego descargaremos el [SDK 4 de Flex](http://opensource.adobe.com/wiki/display/flexsdk/Download+Flex+4) y lo descomprimiremos en un lugar seguro donde no lo puedas borrar.  
  
Ahora abrimos Flex 3, y nos vamos al menú **Window** y damos click a **Preferences**, en la ventana que aparece, seleccionamos de la lista de la izquierda **Flex->Installed Flex SDKs**  
  

![](https://www.cristalab.com/images/tips/flex/flex4builder3/flex4builder301.png)

  
  
Seguidamente le damos al boton Add y buscamos la carpeta donde guardamos el SDK4, al aceptar veremos:  
  

![](https://www.cristalab.com/images/tips/flex/flex4builder3/flex4builder302.png)

  
  
El check que vemos, nos permite definir que SDK queremos usar por default en Flex3. Pero aun así, es posible que nuestros proyectos creados para Flex 4 no funcionen, ya que estos requieren Flash Player 10.  
  
Para eso abrimos nuestro proyecto y nos vamos al menu **Project->Properties**  
  

![](https://www.cristalab.com/images/tips/flex/flex4builder3/flex4builder303.png)

  
  
Y veremos en la opción Flex Compiler la configuración por default:  
  

![](https://www.cristalab.com/images/tips/flex/flex4builder3/flex4builder304.png)

  
  
Aquí podemos seleccionar con que SDK queremos trabajar, aunque vemos que dice SDK4 por default, personalmente me gusta asignarle por el comboBox (que aparece en la línea inferior) con que SDK trabajaré.  
  
Asimismo, como les comenté, necesitamos que nuestro proyecto sea Flash Player 10, entonces cambiamos la versión:  
  

![](https://www.cristalab.com/images/tips/flex/flex4builder3/flex4builder305.png)

  
  
Eso es todo, a disfrutarlo ![:)](/foros/images/smiles/icon_happy.gif)  
  
[Aquí tienes](http://livedocs.adobe.com/flex/gumbo/gumbo_featuresmigrate.pdf) información adicional. ![;)](/foros/images/smiles/icon_wink.gif)