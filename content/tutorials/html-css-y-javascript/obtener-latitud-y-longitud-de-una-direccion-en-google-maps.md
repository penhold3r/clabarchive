---
title: "Obtener latitud y longitud de una dirección en Google Maps"
author: drarock
date: 2008-12-07
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 61531
originalUrl: https://www.cristalab.com/tutoriales/obtener-latitud-y-longitud-de-una-direccion-en-google-maps-c65381l/
---

A veces es necesario obtener los valores de latitud y longitud para ubicar una dirección en un mapa, yo en lo personal la he necesitado cuando he utilizado el componente [GMap](http://www.afcomponents.com/components/g_map/) en flash.  
  
Primero se debe ir a la pagina de [Google Maps](https://maps.google.com/) y buscar la dirección deseada, este truco funciona sólo si la dirección esta indicada en el **centro del mapa** (por defecto esta centrada así que no mover el puntero).  
  
Entonces si la dirección esta indicada en el centro, escribimos este código [javascript](https://www.cristalab.com/tips/tags/javascript) en la barra de direcciones:  
  

**Código :**

```
javascript:void(prompt('',gApplication.getMap().getCenter()));
```

  
  
Al ejecutarlo saldrá un mensaje con las coordenadas, y listo! Y en caso se lo estén preguntando, el valor del lado izquierdo es la Latitud y el de la derecha la Longitud.