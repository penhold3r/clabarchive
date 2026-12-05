---
title: "Instalar el plugin de Visual Source Safe en Flex Builder 3"
author: HernanRivas
date: 2008-03-01
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 22478
originalUrl: https://www.cristalab.com/tutoriales/instalar-el-plugin-de-visual-source-safe-en-flex-builder-3-c53202l/
---

Este es el primer problema que me surgió cuando instalé el [Flex Builder 3](https://www.cristalab.com/tips/tags/flex). Por defecto trae como opción de control de versiones el [CVS](https://en.wikipedia.org/wiki/Concurrent_Versions_System). Lo que no está mal, ya que al ser [open source](https://www.google.es/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Fes.wikipedia.org%2Fwiki%2FC%25C3%25B3digo_abierto&ei=AD7NR_CbK5igngOTq6zbDA&usg=AFQjCNEaJPEKV2d4VICX0SStSE0PQkaYtg&sig2=qn1tJ6YBlLDvHB4MNOlJGw) es una excelente opción.  
  
Pero si les pasa como a mí y necesitan usar el mismo estándar en toda la empresa (el [VSS](https://en.wikipedia.org/wiki/Visual_SourceSafe), en mi caso), la cosa se complica.  
  
Este mismo problema ya había surgido con la versión anterior de Flex Builder 3, el Flex Builder 2, donde la solución era instalar un plugin, el _Java Developer Tools_, y luego el del VSS. Pero este mismo método no me funcionó, porque no pude encontrar el plugin de Java entre los plugins que me ofrecía Flex Builder 3.  
  
Mi solución fue optar por trabajar con Eclipse 3.3 y el plugin de Flex (que me costó bastante encontrar, link abajo). Luego de descargar ambos, instalé el plugin de VSS y todo anduvo de mil maravillas.  
  
Pero como me quedé con ganas de usar Flex Builder 3 (por que no me quería dar por vencido, hasta donde sé, Flex Builder 3 y Eclipse son funcionalmente idénticos), copié todos los plugins que tenía en el Eclipse y los pegué (sin reemplazar nada) en la carpeta de plugins de Flex Builder 3.  
  
Y funcionó, sin mayor problema. Lo único malo es que debería haber probado copiar los plugins uno por uno para ver cuál era exactamente el que tenía que copiar en un principio.  
  
**Conclusión:** Si, como yo, se ven en la necesidad de usar el VSS, opten por Eclipse. Es más práctico.  
  

*   [Descargar Elipse 3.3.2](http://www.eclipse.org/downloads/download.php?file=/eclipse/downloads/drops/R-3.3.2-200802211800/eclipse-SDK-3.3.2-linux-gtk.tar.gz)  
    
*   [Descargar el plugin de VSS para Eclipse](http://sourceforge.net/projects/vssplugin/)

  
  
Descargar el plugin de Flex 3 es más complicado y requiere estar registrado en Adobe. Lo que tienen que hacer es ir a [adobe.com/downloads](http://www.adobe.com/downloads/), seleccionar Flex 3 en las opciones y descargarlo. Por las dudas el link a la página de descarga, una vez logueados es [esta](http://www.adobe.com/cfusion/tdrc/index.cfm?product=flex_eclipse&loc=en_us).