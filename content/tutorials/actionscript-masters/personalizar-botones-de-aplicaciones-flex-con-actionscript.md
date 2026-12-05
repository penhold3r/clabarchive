---
title: "Personalizar botones de aplicaciones Flex con Actionscript"
author: Zguillez
date: 2008-12-18
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 19770
originalUrl: https://www.cristalab.com/tutoriales/personalizar-botones-de-aplicaciones-flex-con-actionscript-c65916l/
---

Este [tip](https://www.cristalab.com/tips/) es una continuación a tip escrito por [Mx](https://www.cristalab.com/usuario/2122-mariux) sobre como personalizar botones (y componentes en general) de Flex:  
  

*   [Flex y diseñadores: Importar diseño desde Photoshop a Flex](https://www.cristalab.com/tips/65839/flex-y-disenadores-importar-diseno-desde-photoshop-a-flex.html)

  
  
En ese tip, Mx mostraba como podemos utilizar gráficos de [Photoshop](https://www.cristalab.com/tips/tags/photoshop) para sustituir los gráficos estándar del componente. Ella mostró la forma de hacerlo desde los menús de [Flex Builder](https://www.cristalab.com/tutoriales/216/tutorial-de-flex-builder-2.html) y el resultado de ese proceso es la generación de un archivo [CSS](https://www.cristalab.com/tips/tags/css) como, por ejemplo, este:  
  

**Código :**

```
Button {
   upSkin: Embed("img/ico1.png");
   overSkin: Embed("img/ico2.png");
   downSkin: Embed("img/ico3.png");
   disableSkin: Embed("img/ico4.png");
}
```

  
  
Con esto cambiaremos el aspecto de **TODOS los componentes botón** de nuestra aplicación. Pero.. **¿que pasa si queremos cambiar el aspecto de un botón en concreto?** por ejemplo para un botón de "_Play_" o de "_Stop_" en un reproductor de vídeo.  
  
Para hacer eso, podemos asignar otro "estilo" a ese botón en concreto a través de [actionscritp](https://www.cristalab.com/tips/tags/actionscript).  
  
Para ello abriremos un tag _<mx:Script>_ y ahí incrustaremos los gráficos dentro de variables tipo _Class_, y asignaremos el nuevo estilo al botón a través de _setStyle()_.  
  

**Código :**

```
<mx:Script>
   <![CDATA[
      [Embed("img/ico2_1.png")]
      private var ico1:Class;

      [Embed("img/ico2_2.png")]
      private var ico2:Class;

      [Embed("img/ico2_3.png")]
      private var ico3:Class;

      [Embed("img/ico2_4.png")]
      private var ico4:Class;
      
      private function ini():void
      {
         boton1.setStyle("upSkin", ico1);
         boton1.setStyle("overSkin", ico2);
         boton1.setStyle("downSkin", ico3);
         boton1.setStyle("disableSkin", ico4);
      }
   ]]>
</mx:Script>
```

  
  
De esta manera, todos los componentes botón tendrán el estilo definido desde el archivo CSS menos nuestro botón "boton1" que tendrá el estilo definido en el actionscript.