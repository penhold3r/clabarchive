---
title: "Eliminar el cache del navegador fácil y rápido con una URL"
author: Hernán
date: 2010-10-01
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 16951
originalUrl: https://www.cristalab.com/tutoriales/eliminar-el-cache-del-navegador-facil-y-rapido-con-una-url-c91538l/
---

Imagino que todos aquí hemos tenido una Web en entorno de prueba (Web Flash). Algo del estilo:  
  

_http://xxx.xx.xx.xx/testing/test/swf\_mode.html_

  
Esa URL que no sabes porque puta cachea el cliente cada vez la ve, incluso las consultas XML, a veces aunque uses trucos de carga como "random()\*99999999".  
  
Es importante en esos casos, en especial con algo en prueba que cambia cada 2 segundos, poder mandar un link al cliente o verlo fácilmente seguros de que no tenemos _cache_.  
  
Si quieres hacerlo, solo agreguen a cada versión un "/" en el path.  
  
Ejemplo:

**URL sin cache :**

http://xxx.xx.xx.xx**////**testing/test/swf\_mode.html

  
  
Parece tonto, pero hablando con [Elder](https://www.cristalab.com/usuario/185-eldervaz), me dí cuenta no muchos lo saben, y es increíblemente práctico.  
  

## ¿Por que funciona?

  
Fácil, el cache lo toma por el path, agregas "/", modificaste el path. Y te evitas problemas de cambiar nombres, etc.  
  
Advertencia: ESTO no elimina otros métodos de carga sin cache, como el del random, etc. **Esto es para trabajar en testing, no producción.** Quedán advertidos.  
  
Espero les sirva ![^^](/foros/images/smiles/icon_miau.gif)