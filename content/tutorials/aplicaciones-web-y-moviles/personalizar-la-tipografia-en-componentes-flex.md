---
title: "Personalizar la tipografía en componentes Flex"
author: Zguillez
date: 2008-12-30
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 14656
originalUrl: https://www.cristalab.com/tutoriales/personalizar-la-tipografia-en-componentes-flex-c66356l/
---

En este [tip](https://www.cristalab.com/tips) mostraré como incrustar tipografías dentro de nuestras aplicaciones [Flex](https://www.cristalab.com/tips/tags/flex) para poder utilizarlas en campos de textos o en componentes.  
  
Lo primero que tendremos que hacer es crear un documento [Flash](https://www.cristalab.com/tips/tags/flash) que es el que "guardará" la tipografía.  
  
Dentro de este documento vació de Flash pulsaremos con el botón derecho del mouse, y en el menú desplegable seleccionaremos "_**New Font...**_".  
  

![](https://www.cristalab.com/images/tips/flex/embedFont/ScreenHunter_001.png)

  
  
Esto nos abrirá un panel donde seleccionaremos la tipografía que queramos incrustar y le daremos un nombre.  
  

![](https://www.cristalab.com/images/tips/flex/embedFont/ScreenHunter_003.png)

  
  
Ahora nos aparecerá un nuevo símbolo en la librería. Deberemos darle opciones de _Linkage_. Daremos click derecho y en el panel seleccionaremos "_Exportar para Actionscript_".  
  

![](https://www.cristalab.com/images/tips/flex/embedFont/ScreenHunter_007.png)

  
  
Una vez hecho esto publicaremos la película Flash.  
  
Ahora iremos a la parte de Flex:  
  
En el documento de Flex deberemos referenciar el archivo SWF que contiene la tipografía. Esto lo haremos dentro del tag _<mx:Style>_. Utilizaremos @font-face para hacer un embed del archivo SWF y con fontFamily indicaremos el nombre de la tipografía que queremos incrustar.  
  

**Código :**

```
<mx:Style>
   @font-face
   {
      src: url("fonts/hooge06_55.swf");
      fontFamily: "hooge 06_55";
   }
</mx:Style>
```

  
  
Ahora crearemos un estilo que asigne esta tipografía.  
  

**Código :**

```
<mx:Style>
   @font-face
   {
      src: url("fonts/hooge06_55.swf");
      fontFamily: "hooge 06_55";
   }
   .hoogeFont
   {
            fontFamily: "hooge 06_55";
            fontSize: 16;
   }
</mx:Style>
```

  
  
En el lienzo del documento Flex añadiremos, por ejemplo, un botón.  
  

**Código :**

```
<mx:Button label="Button" horizontalCenter="0" verticalCenter="0"/>
```

  
  

![](https://www.cristalab.com/images/tips/flex/embedFont/ScreenHunter_005.png)

  
  
Ahora le asignaremos el estilo CSS  
  

**Código :**

```
<mx:Button label="Button" horizontalCenter="0" verticalCenter="0" styleName="hoogeFont"/>
```

  
  

![](https://www.cristalab.com/images/tips/flex/embedFont/ScreenHunter_008.png)

  
  
Y listo! ya tenemos nuestro componente con la tipografía que queramos.