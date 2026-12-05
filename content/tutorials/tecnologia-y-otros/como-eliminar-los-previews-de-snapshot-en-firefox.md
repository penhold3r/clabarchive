---
title: "Cómo eliminar los previews de SnapShot en Firefox"
author: NEO_JP
date: 2007-07-07
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 21089
originalUrl: https://www.cristalab.com/tutoriales/como-eliminar-los-previews-de-snapshot-en-firefox-c42127l/
---

Siguiendo el tema: [¡Muerte a Snap Shot! Pop-ups "2.0"](https://www.cristalab.com/blog/42061/muerte-a-snap-shot-pop-ups-2.0), escribo este [tip](https://www.cristalab.com/tips/) para ocultar esa intrusiva [_ventanita dospuntocero_](http://www.snap.com/about/shots.php) que aparece con cada rollover a un enlace externo para [Firefox](https://www.google.es/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Fwww.mozilla-europe.org%2Fes%2Fproducts%2Ffirefox%2F&ei=xRGQRveiOYqqxAH4wdzOCA&usg=AFQjCNGUClG52_9jmJT0Z_cxnPVuH-glaQ&sig2=t439DhqF82PYmY5WsHkUgg) usando [Stylish](https://addons.mozilla.org/en-US/firefox/addon/2108).  
  

![](https://www.cristalab.com/images/blog/snap1.png)

  
  

1.  Instalar [Stylish](https://addons.mozilla.org/en-US/firefox/addon/2108) y reiniciar Firefox.  
    
2.  Dar click derecho en el **icono de Stylish** en la parte inferior derecha.  
    
3.  Crear un userstyle en blancfo: **Write Style** > **Blank Style**.  
    
4.  Escribir la descripción del userstyle: **"Muerte a SnapShot!!"**.  
    
5.  **Copiar y pegar** el siguiente código CSS en el textarea.  
    
6.  Click en **Save**.

**Código :**

```
/*
 * Muerte a SnapShot!!!!!!
 * Por NEO_JP
 * http://www.cristalab.com
 */

html body #snap_com_shot_main,
html body #snap_com_shot_main * {
    display:none !important;
    visibility:hidden !important;
}
```

  
  
_Adiós_ SnapShots.