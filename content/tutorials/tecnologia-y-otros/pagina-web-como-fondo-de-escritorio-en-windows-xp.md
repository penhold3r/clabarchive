---
title: "Página Web como fondo de escritorio en Windows XP"
author: unknown
date: 2007-11-21
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 64972
originalUrl: https://www.cristalab.com/tutoriales/pagina-web-como-fondo-de-escritorio-en-windows-xp-c48852l/
---

En este [Tip](https://www.cristalab.com/tips/) les mostraré como colocar una página web como fondo de escritorio utilizando [iframe](https://es.wikipedia.org/wiki/Iframe) en Windows XP.  
  
Para hacerlo, lo primero que tenemos que hacer es crear un archivo _.html_ con el siguiente contenido:  
  

**Código :**

```
<html>
<body>
<iframe src="http://www.algunaweb.com" height="100%" width="100%"></iframe>
</body>
</html>
```

  
Donde:  

  
*   **http://www.algunaweb.com** será reemplazada por la web que queramos visualizar.  
    
*   **width** indica el ancho al que será ajustada la web, puede ser un valor en porcentaje o en pixeles.  
    
*   **height** indica el alto al que será ajustada la web, puede ser un valor en porcentaje o en pixeles.  
    

  
  
Después de esto hacemos click derecho en el escritorio y nos vamos a _properties > desktop > browse_ y seleccionamos el archivo html que creamos.  
  

![](https://www.cristalab.com/images/tips/hack/win-desktop/DisplayProperties.gif)

  
  
Aquí un ejemplo:  
  

![](https://www.cristalab.com/images/tips/hack/win-desktop/IframeBGThumb.gif)

  
  
Ya que cualquier archivo html (que pueda leerse con Internet Explorer) puede colocarse como fondo de escritorio, tal vez quieras colocar un Lector de Feeds como fondo o un menú, aplicación o fondo dinámico en Flash. ¡Puedes experimentar!  
  
Espero les sea útil. ![:)](/foros/images/smiles/icon_happy.gif)