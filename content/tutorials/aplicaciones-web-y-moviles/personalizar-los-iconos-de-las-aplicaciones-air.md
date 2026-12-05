---
title: "Personalizar los iconos de las aplicaciones AIR"
author: lfgarcia
date: 2008-03-07
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 25270
originalUrl: https://www.cristalab.com/tutoriales/personalizar-los-iconos-de-las-aplicaciones-air-c53508l/
---

Si estas desarrollando una aplicación con [AIR](https://www.cristalab.com/tips/tags/air), seguramente buscas personalizar el icono que se muestra al ejecutarla. Mi aplicación esta hecha en [Flex Builder 3](https://www.cristalab.com/tips/tags/flex), pero esto te sirve para todas las tecnologias soportadas por [AIR](https://www.cristalab.com/tips/tags/air).  
  
En realidad es muy sencillo, solo tienes que crear 4 imagenes png que serán tus iconos con los siguientes tamaños:  
  

*   16 x16 px  
    
*   32 x 32 px  
    
*   48 x 48 px  
    
*   128 x 128 px

  
  
Una vez que tengas tus cuatro iconos, copialos en la carpeta **bin-debug** y en **src**.  
  

![](https://www.cristalab.com/images/tips/air/iconos_air/Imagen3.png)

  
  
en mi caso yo cree la carpeta _icons_ para mejor organización. Después busca en el archivo _TUAPLICACION-app.xml_ de la carpeta _bin-debug_ y de la carpeta _src_, una etiqueta comentada <icon>, quita los comentarios y pone la ruta correspondiente.  
  

**Código :**

```
<icon>
      <image16x16>icons/labo16.png</image16x16>
      <image32x32>icons/labo32.png</image32x32>
      <image48x48>icons/labo48.png</image48x48>
      <image128x128>icons/labo128.png</image128x128>
   </icon>
```

  
  
Una vez hecho esto, compila tu aplicación AIR y disfruta de tu icono personalizado, darás un mejor impacto.