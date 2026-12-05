---
title: "Fuentes con calidad en IE7 e IE8 usando font-face y jQuery"
author: Kinduff
date: 2011-11-17
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 24607
originalUrl: https://www.cristalab.com/tutoriales/fuentes-con-calidad-en-ie7-e-ie8-usando-font-face-y-jquery-c102146l/
---

Si has utilizado **[font-face](https://www.cristalab.com/tags/css/)** para utilizar tus propias [fuentes](https://www.cristalab.com/tags/tipografia/) al momento de desarrollar un sitio web, seguramente te has encontrado con el inconveniente de **ver tus fuentes en IE7 e IE8 con una calidad muy baja y con un detallado pésimo**, cuando en otros navegadores se ve suave y estilizada.  
  
Esto es debido a un filtro que utilizan estos navegadores llamado [ClearType](https://es.wikipedia.org/wiki/ClearType), que se supone que ayuda a mejorar las fuentes, pero hace todo lo contrario con fuentes personalizadas.  
  

![](http://l4c.me/uploads/ie-sucks-1321551729_full550.png)  

  
  
En [allcreatives](http://allcreatives.net/) nos cuentan una solución para poder deshabilitar este filtro, y también veremos la opción de realizar este proceso con un plugin de [jQuery](https://www.cristalab.com/tags/jquery/).  
  

## Filtro directo al CSS

  
Vamos a necesitar agregar la siguiente linea al elemento que queramos que le afecte.  

**Código :**

```
filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src=hIEfix.png,sizingMethod=crop);zoom:1;
```

  
Y vamos a descargar y añadir [esta imagen](http://allcreatives.net/wp-content/uploads/demos/ieff-fix/hIEfix.png) en el directorio donde estemos modificando nuestro archivo.  
  
**Ejemplo**  

**Código :**

```
h2, p {
       font: 36px/44px 'OldSansBlackRegular', Arial, sans-serif;
       letter-spacing: 0;
       filter: progid:DXImageTransform.Microsoft.AlphaImageLoader(src=hIEfix.png,sizingMethod=crop);
       zoom:1;
}
```

  
  

## Filtro automático con [jQuery](https://www.cristalab.com/tags/jquery/)

  
Igualmente en **allcreatives** nos ofrecen la opción de realizar este proceso con un plugin de [jQuery](https://www.cristalab.com/tags/jquery/).  
  
Primero necesitaremos descargar el siguiente archivo: [IE @font-face ClearType fix V0.1](http://allcreatives.net/wp-content/uploads/resource/jQueryIEffClearTypeFix.zip)  
  
Necesitaremos la versión de [jQuery](http://jquery.com/) 1.4 o superior y lo insertaremos de la siguiente manera.  

**Código :**

```
<script type="text/javascript" src="jquery.js"></script>
<script type="text/javascript" src="IEffembedfix.jQuery.js"></script>
```

  
Y para hacer el llamado lo hacemos de la siguiente manera.  

**Código :**

```
<script type="text/javascript">
    $(document).ready(function(){
 
        $("h2, p").ieffembedfix();
 
    });
</script>
```

  
Por último puedes cambiar los selectores "h2" y "p" de acuerdo a tus necesidades.  
  

## Resultado final

  
Podemos ver en la siguiente comparación el [antes](http://allcreatives.net/wp-content/uploads/demos/ieff-fix-jQuery/online-demo-wo.html) y el [después](http://allcreatives.net/wp-content/uploads/demos/ieff-fix-jQuery/online-demo.html) de utilizar el filtro. Es una buena solución para los que seguimos desarrollando para versiones inferiores de IE9.