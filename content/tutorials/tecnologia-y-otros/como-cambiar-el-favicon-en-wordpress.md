---
title: "Cómo cambiar el favicon en WordPress"
author: alessandro15
date: 2012-01-13
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 26186
originalUrl: https://www.cristalab.com/tutoriales/como-cambiar-el-favicon-en-wordpress-c103278l/
---

En este sencillo [tutorial](https://www.cristalab.com/tutoriales/) veremos cómo cambiar el favicon en [Wordpress](https://www.cristalab.com/tags/wordpress/). El favicon es el ícono que vemos en la barra de direcciones del [navegador](https://www.cristalab.com/tags/navegadores/) y éste debe tener formato .ico. Primero veremos algunas opciones sencillas de cómo obtener un favicon.  
  
  

## Cómo crear un favicon

  
  

### Exportar como .ico directamente desde Corel Draw:

Es la forma en que yo lo hago, sólo hay que crear un documento nuevo en **RGB**, importar la imagen o crear directamente el ícono desde allí, y luego exportamos. Vamos a menú **Archivo**, seleccionamos el formato **.ico** y hacemos click en **exportar**.  
  
![](http://l4c.me/uploads/ico-corel-1326677593_full550.jpg)  
  
  

### Crear un .ico mediante algún servicio on line

  
Hay muchas páginas que ofrecen convertir tu imagen a formato .ico. Algunas son [chami.com](http://www.chami.com/html-kit/services/favicon/), [genfavicon](http://www.genfavicon.com/es/), [converticon](http://converticon.com/), etc... En estos sitios sólo debes subir la imagen y ya las convierten a .ico.  
  

## Cambiar el favicon en WordPress

  
Esto es muy simple, sólo hay que subir el favicon en formato **.ico** al directorio principal, normalmente **/public\_html**. Wordpress usa por defecto el favicon que está ubicado en el directorio principal.  
  

![](http://l4c.me/uploads/favicon-300x163-1326677063_full550.jpg)

  
  
También puedes cambiar el favicon en el escritorio, mediante el archivo **functions.php** de tu template. Primero hay que subir el favicon mediante algún cliente FTP, como Filezilla a la carpeta **/wp-content** de WordPress. Después hay que agregar al archivo functions.php del tema activo el siguiente código:  
  

**Código :**

```
function favicon4admin() {
 
 echo '<link rel="Shortcut Icon" type="image/x-icon" href="' . get_bloginfo('wpurl') . '/wp-content/favicon.ico" />';

}

add_action( 'admin_head', 'favicon4admin' );
```

  
Guardamos y listo.  
  
Pueden ver el favicon cambiado en [mi blog](http://vooro.com.ar), tanto en la sección principal como en el Escritorio. (Pueden Registrarse así ven).  
  
Espero que les sirva, saludos. ![:)](/foros/images/smiles/icon_happy.gif) ![:D](/foros/images/smiles/icon_sunrise.gif) ![:cool:](/foros/images/smiles/icon_cool.gif) ![^^](/foros/images/smiles/icon_miau.gif)