---
title: "Bloquear Adsense en FireFox con Greasemonkey"
author: Cep
date: 2007-05-15
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 24199
originalUrl: https://www.cristalab.com/tutoriales/bloquear-adsense-en-firefox-con-greasemonkey-c39384l/
---

[Greasemonkey](http://www.greasespot.net/) es una extensión de [Firefox](http://www.firefox.com) la cuál permite modificar la apariencia y funcionalidad de una página web a través de códigos javascript.  
  

*   [Descargar Greasemonkey para Firefox](https://addons.mozilla.org/es-ES/firefox/addon/748)

  
  
Una vez instalado podremos crearnos una biblioteca de códigos javascript para modificar las páginas web que estemos visualizando.  
  

![](https://www.cristalab.com/images/tips/hack/ads-google/01.png)

  
  
Aquí les dejo [un script](http://cep.la/js/remove.google.adds.js), con el cual se no se visualizarán los anuncios de google ([adsense](https://es.wikipedia.org/wiki/AdSense)) en cualquier pagina web  
  

**Código :**

```
// JavaScript Document
// ==UserScript==
// @name        Remove Google Ads
// @namespace        http://cep.la/
// @description        Remove google ads
// @include        *
// ==/UserScript==

var iframes = document.getElementsByTagName("iframe");
for(var x = 0; x<iframes.length; x++){
   if(iframes[x].getAttribute("name") == "google_ads_frame")
      iframes[x].style.display = "none";
}
```

  
  
Saludos!!