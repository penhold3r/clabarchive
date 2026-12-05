---
title: "Kit de fuentes para @font-face con Fontsquirrel"
author: kakashi2000
date: 2013-03-14
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 21392
originalUrl: https://www.cristalab.com/tutoriales/kit-de-fuentes-para-font-face-con-fontsquirrel-c109959l/
---

Quieres usar tus fuentes personalizados en tu web?, ¿batallas para que tus fuentes se vean en todos los navegadores y no sabes armar tu font-face? Con Fontsquirrel podrás tener tu kit de fuentes con unos sencillos pasos!  
  
Durante un proyecto que realicé para un Dashborad de nube, el usuario era fanático de las fuentes que hacía en sus PSDs y quería todo tal cual venia en su diseño, para lo cual me proporcionó todas las fuentes que uso en su diseño.  
  
Encontré sitios que me ayudaron cómo armar mi font-face para que pudiera cargar los archivos .ttf y .eot para **Internet Explorer** pero era demasiado tedioso estar convirtiendo estos archivos en ttf a eot a svg y woff. Así que dí con este maravilloso sitio que me resuelve la vida con sólo importar el archivo ttf y el mismo me da todos lo que necesito y a un mas, el [código armado del @font-face](https://www.cristalab.com/tags/font-face/)!!  
  

![](http://l4c.me/fullsize/font-face-1363298961.png)

  
  
Te mostraré lo rápido y fácil que es usar [FontsSquirrel](http://www.fontsquirrel.com/). Primero seleccionar tu archivo del fuente .ttf y sigue los pasos.  
  

![](http://clabie.com/uploads/51438c2d173070ab24000002_o.png)

  
  
Después de generar el kit debe ir cargando de esta manera  

![](http://clabie.com/uploads/51438c56173070ab24000003_o.png)

  
  
Una vez terminado se descarga tus archivos comprimidos.  

![](http://clabie.com/uploads/51438c7e173070ab24000004_m.png)

  
  
Al abrirlos verás como están todos los formatos listo para subirlos a tu directorio web y lo interesante es que viene la hoja de estilos ya con el font-face armado.  
  

![](http://clabie.com/uploads/51438ca1173070ab24000005_m.png)

  
  
Asi mismo al abrir el archivo verás lo siguiente  

**Código :**

```
@font-face {
    font-family: 'kondolarbold';
    src: url('kondolar-bold.eot');
    src: url('kondolar-bold.eot?#iefix') format('embedded-opentype'),
         url('kondolar-bold.woff') format('woff'),
         url('kondolar-bold.ttf') format('truetype'),
         url('kondolar-bold.svg#kondolarbold') format('svg');
    font-weight: normal;
    font-style: normal;
}
```

  
  
Listo para hacer copy & paste a tu CSS3. Como viste, fácil y rápido con solo un archivo. Espero que sea útil para ti.  
  
Buena suerte!  
![:cool:](/foros/images/smiles/icon_cool.gif)