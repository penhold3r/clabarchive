---
title: "Hacer ping a otro servidor con Javascript"
author: Kinduff
date: 2012-06-28
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 28759
originalUrl: https://www.cristalab.com/tutoriales/hacer-ping-a-otro-servidor-con-javascript-c106477l/
---

En este [tutorial](https://www.cristalab.com/tutoriales/) express les muestro la manera de hacer ping a otro [servidor](https://www.cristalab.com/tags/servidores/) con [Javascript](https://www.cristalab.com/tags/javascript/).  
  
En un proyecto que estoy realizando me vi en la necesidad de realizar un chequeo rápido a otro servidor para ver si estaba en línea, es decir, necesitaba hacer un ping a otro server por medio de javascript sin [PHP](https://www.cristalab.com/tags/php/). La siguiente función nos regala esta posibilidad.  

**Código :**

```
function ping(){
   var pingserver = new Image();
   pingserver.src = "http://www.cristalab.com/images/header/logo.png";

   if (pingserver.height>0) {
      alert("Online");
   } else {
      alert("Offline");
   }
}
```

  

  
2.  var pingserver = new Image(); // Creamos un nuevo objeto imagen  
    
3.  pingserver.src = "..." // El source la imagen es alguna imagen del server que queremos revisar.  
    
4.  if (pingserver.height>0) { ... } else { ... } // Condicional para revisar la altura de la imagen, si es menor a cero, entonces no existe, por lo tanto el server está caído, si es mayor, está en linea.  
    

  
No es posible hacer un ping directamente a un servidor con javascript, pero lo que sí se puede hacer es crear una imagen con el source de alguna imagen dentro del server al que queremos hacerle el ping, revisar su altura y devolver _true_ o _false_.  
  
Rápido y útil. Espero les sirva para algo. Cualquier duda en mi twitter [@kinduff](https://twitter.com/kinduff) o aquí en los comentarios.