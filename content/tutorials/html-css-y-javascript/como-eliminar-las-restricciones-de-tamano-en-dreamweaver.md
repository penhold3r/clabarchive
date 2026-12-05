---
title: "Cómo eliminar las restricciones de tamaño en Dreamweaver"
author: Zerma
date: 2009-02-02
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 10750
originalUrl: https://www.cristalab.com/tutoriales/como-eliminar-las-restricciones-de-tamano-en-dreamweaver-c68051l/
---

Se que a varios les ha pasado, que intentando pegar mucho texto o imágenes muy grandes en un documento de [Dreamweaver](https://www.cristalab.com/tips/tags/dreamweaver), aparece el siguiente mensaje de error:  
  

![](https://www.cristalab.com/images/tips/dreamweaver/restriccionesTamano/restriccionesTamano01.png)

  
  
¿El archivo es muy grande y puede tardar mucho así que mejor copio y pego por partes?! Eso tiene un 0 en [usabilidad](https://www.cristalab.com/tips/tags/usabilidad), es mi tiempo y yo se como lo gasto, es increíble que te restrinjan el tamaño de bytes en el texto que pegas, pero esto tiene una solución. Dreamweaver tiene scripts para sus funciones y todos estos scripts están guardados en una carpeta del sistema en la siguiente ruta  
  

**Código :**

```
X:\Archivos de programa\Macromedia\Dreamweaver X\Configuration\Commands
```

  
  
(Tal vez en versiones recientes no sea Macromedia sino Adobe)  
  
Ahí deben buscar un archivo llamado **InsertOfficeDoc.js**:  
  

![](https://www.cristalab.com/images/tips/dreamweaver/restriccionesTamano/restriccionesTamano02.jpg)

  
  
Pueden abrir el archivo con el mismo Dreamweaver o cualquier otro editor y deben buscar las siguientes lineas de código:  
  

![](https://www.cristalab.com/images/tips/dreamweaver/restriccionesTamano/restriccionesTamano03.png)

  
  
La primera marcada es para el mensaje de advertencia que nuestro archivo es grande y que va a tardar, que si queremos continuar, la segunda, es la más importante, es la que le pone un alto al tamaño de lo que vamos a pegar, esos números están en bits, lo que debemos hacer es aumentarles unos cuantos 0's para aumentar el tamaño de la restricción:  
  

![](https://www.cristalab.com/images/tips/dreamweaver/restriccionesTamano/restriccionesTamano04.png)

  
  
Guardamos el archivo y reiniciamos Dreamweaver y por arte de magia nuestros dolores de cabeza han desaparecido, podemos pegar cuanto texto se nos antoje ![:wink:](/foros/images/smiles/icon_wink.gif)