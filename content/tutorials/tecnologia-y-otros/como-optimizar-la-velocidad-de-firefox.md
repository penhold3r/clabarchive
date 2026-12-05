---
title: "Cómo optimizar la velocidad de FireFox"
author: M@U
date: 2007-09-10
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 20398
originalUrl: https://www.cristalab.com/tutoriales/como-optimizar-la-velocidad-de-firefox-c45371l/
---

Este [hack](https://www.cristalab.com/tips/tags/hack) permite optimizar la velocidad de [FireFox](https://www.cristalab.com/tips/tags/firefox). Concretamente haremos que el navegador que no espere para mostrar en pantalla la información que recibe.  
  

### Paso 1:

  
Escribe “_**about:config**_” en la barra de direcciones de FireFox y aprieta _Enter_.  
  
Esto te llevara a la página de **configuración avanzada** de Firefox, donde encontraras entre otras cosas los siguientes valores:  
  

  
*   network.http.pipelining  
    
*   network.http.proxy.pipelining  
    
*   network.http.pipelining.maxrequests  
    

  
  

### Paso 2:

  
Modifica esas entradas de la siguiente manera: haciendo clic sobre ellas y verás que cambian sus valores de “_falso_” a “_verdadero_”...  
  

  
*   Cambia “_network.http.pipelining_” a “_true_”  
    
*   Cambia “_network.http.proxy.pipelining_” a “_true_”  
    
*   Cambia “_network.http.pipelining.maxrequests_” a un número por el rango de 25  
    

  
  

### Paso 3:

  
Haz clic con el botón derecho en cualquier lugar de la página y seleccionando “_Nuevo_” > “_Entero_”... Nombra el nuevo campo como “ _nglayout.initialpaint.delay_ ” y ponle un valor de 0.  
  
Listo!