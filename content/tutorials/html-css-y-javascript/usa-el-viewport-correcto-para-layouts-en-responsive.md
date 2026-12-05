---
title: "Usa el Viewport correcto para layouts en responsive"
author: Alivan
date: 2014-05-03
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 21034
originalUrl: https://www.cristalab.com/tutoriales/usa-el-viewport-correcto-para-layouts-en-responsive-c113342l/
---

Configurar correctamente el [viewport para layouts en responsive](https://www.cristalab.com/tags/responsive/) **es clave para que nuestros diseños se visualicen sin problemas** en todos los dispositivos móviles, sin embargo no todo el mundo lo define correctamente.  
  
Muchos desarrolladores definen el meta viewport de la siguiente forma:  

**Código :**

```
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
```

  
  
O de esta otra:  

**Código :**

```
<meta name="viewport" content="width=device-width, initial-scale=1, user-scalable=no">
```

  
  
Aunque el responsive funciona, las propiedades _user-scalable=no_ y _maximum-scale=1_ **no le permiten hacer zoom** al usuario. Esto puede resultar un problema para algunas personas. Aunque los elementos de nuestra web tengan tamaños adecuados puede haber algunos que no se puedan ver correctamente.  
  
Por ejemplo: los textos en imágenes podrían verse demasiado pequeños en un móvil. En este caso el usuario tenderá a hacer zoom para leerlo, pero no podrá. Esto supone **una frustración** para el usuario, algo que tenemos que evitar para ofrecer **una buena experiencia de usuario**.  
  

## El uso correcto del meta tag viewport

  
Lo único que tenemos que hacer al poner el meta viewport en nuestro código es eliminar _maximum-scale_ y _user-scalable_.  

**Código :**

```
<meta name="viewport" content="width=device-width, initial-scale=1">
```

  
  
Por defecto, _user-scalable_ tiene el valor de _yes_, es decir, **el zoom está activado.** Si no definen _maximum-scale_, el zoom máximo será el determinado por el navegador, por lo que tampoco necesitamos indicarlo.  
  
Espero que tengan en cuenta este pequeño tip de ahora en adelante. Por muy insignificante que pueda parecer, los detalles hacen la diferencia y hacen felices a los usuarios.