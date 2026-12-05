---
title: "Personalizar la barra de administración de wordpress"
author: jordano_p
date: 2012-08-27
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 36037
originalUrl: https://www.cristalab.com/tutoriales/personalizar-la-barra-de-administracion-de-wordpress-c107607l/
---

Mientras más fácil nos ponemos las cosas a nosotros mismos en la administración de nuestro [blog](https://www.cristalab.com/tags/blogs/), más llevadera será esta tarea. [WordPress](https://www.cristalab.com/tags/wordpress/) desde la **versión 3.1** agregó la barra de administración para ayudarnos en la administración del blog, y muchos la eliminan por que les estorba. En este post agregaremos botones que funcionen como acceso directo a las tareas más comunes que realizamos sin necesidad de ir al **panel de control del blog**, y eliminaremos los que no nos interesen, además agregaremos un enlace para eliminar entradas y páginas desde la barra y moveremos la barra de administración de lugar.  
  
En wordpress no existe un entorno gráfico para agregar botones personalizados a esta barra, pero los agregaremos añadiendo funciones y utilizando los ganchos que nos proporciona el [API de wordpress](http://codex.wordpress.org/WordPress_API%27s). En este tutorial explicaré cómo agregar vínculos individuales y vínculos anidados en la **barra de administración de wordpress.**  
  

![](http://l4c.me/uploads/wpctb-1346110789_full550.jpg)

  
  

## Agregar un enlace simple a la barra de administración

  

![](http://l4c.me/fullsize/sin-titulo-89-1346109555.jpg)

  
Para agregar un nuevo enlace personalizado en la **barra de administración de WordPress,** agregamos la siguiente función en el archivo **function.php** de tu theme.  
  
Aprovecharé y utilizarée mi blog como ejemplo, agregarée algunos botones de zonas que visito con mucha frecuencia y un enlace a la zona de descargas y otro al panel de estadísticas, y los organizaré de la siguiente forma.  

  
*   Mis Herramientas  
    \- Descargar  
    \- Estadísticas  
    \- Comentarios  
    

  

**Código :**

```
function add_custom_link_admin_bar() {
   global $wp_admin_bar;
   if ( !is_super_admin() || !is_admin_bar_showing() )
      return;
   $wp_admin_bar->add_menu( array(
   'id' => 'CustomLink',//ID del link
   'title' => __( 'Mis herramientas'),//Nombre a mostrar en el enlace
   'href' => __('http://www.web-desings.com/'),//Enlace del link
   ) );
}
add_action('admin_bar_menu', 'add_sumtips_admin_bar_link',25);
```

  
Es una función bastante simple, sólo debes editar los valores de _**ID, title, href**_, por el valor que desees.  
  

## Agregar sub-menú en la barra de administración de wordpress

  
Para agregar otros enlaces como sub menú al link **Mis Herramientas**, sólo debemos agregar un valor más al array, este es el valor _**parent=>id\_link\_padre**_, de esta forma los enlaces que contengan _parent=>CustomLink_ serán agregados como hijos del link **Mis Herramientas**, analicen el siguiente código y lean los comentarios y seguro lo entienden perfectamente.  
  

![](http://l4c.me/fullsize/sin-titulo-90-1346109951.jpg)

  
  

**Código :**

```
// Add sub menu link "Descargas"
   $wp_admin_bar->add_menu( array(
      'parent' => 'CustomLink',//Nombre del link padre
      'id'     => 'downloadLink',//ID del link
      'title' => __( 'Descargas'),//Nombre a mostrar en el enlace
      'href' => __('vinculo aqui'),//Vínculo del link
   ));

   // Add sub menu link "Estadísticas"
   $wp_admin_bar->add_menu( array(
      'parent' => 'CustomLink',//Nombre del link padre
      'id'     => 'Estat',
      'title' => __( 'Estadísticas'),
      'href' => __('vinculo aqui'),
   ));

   // Add sub menu link "Comentarios"
   $wp_admin_bar->add_menu( array(
      'parent' => 'CustomLink',//Nombre del link padre
      'id'     => 'Comment',
      'title' => __( 'Comentarios'),
      'href' => __('vinculo aqui'),
   ));
```

  

## Eliminar enlaces de la barra de administración de wordpress

  
Ademas de agregar podemos eliminar cualquiera de los enlaces que por defecto de la **barra de administración**, para este ejemplo eliminare la alerta de actualizaciones, esta es una función interesante cuando se le entrega una web creada con **wordpress** a un cliente.  

![](http://l4c.me/uploads/sin-titulo-91-1346109994_full550.jpg)

  

**Código :**

```
function remove_admin_bar_links() {
    global $wp_admin_bar;
    // Elimina el logo de WordPress (desaparece también todo el submenú)
    $wp_admin_bar->remove_menu('wp-logo');
    // Elimina el icono de notificación de actualizaciones
    $wp_admin_bar->remove_menu('updates');
}
add_action( 'wp_before_admin_bar_render', 'remove_admin_bar_links' );
```

  
Además de **_wp-logo_** y **_updates_**, wordpress nos ofrece la posibilidad de eliminar los demás enlaces solamente agregando una nueva linea de código pasando los siguientes parámetros.  

  
*   **_search:_**para eliminar la caja de búsqueda.  
    
*   **_comments_**:Para eliminar el aviso de comentarios  
    
*   **_updates:_**Eliminar el aviso de actualizaciones  
    
*   **_edit:_**Elimina editar entrada y páginas  
    
*   **_get-shortlink:_**Proporciona un enlace corto a esa página/post  
    
*   **_my-sites:_**Elimina el menu my sitios, si utilizas la función multisitios de wordpress  
    
*   **_site-name:_**Elimina el nombre de la web  
    
*   **_wp-logo:_**Elimina el logo(y el sub Menú)  
    
*   **_my-account:_**Elimina los enlaces a su cuenta. El ID depende de si usted tiene Avatar habilitado o no.  
    
*   **_view-site:_**Elimina el sub menú que aparece al pasar el cursor sobre el nombre de la web  
    
*   **_about:_**Elimina el enlace “Sobre WordPress  
    
*   **_wporg:_**Elimina el enlace a wordpress.org  
    
*   **_documentation:_**Elimina el enlace a la documentación oficial (Codex)  
    
*   **_support-forums:_**Elimina el enlace a los foros de ayuda  
    
*   **_feedback:_**Elimina el enlace “Sugerencias”  
    

  
De esta forma podemos eliminar algunos de los botones que trae wordpress por defecto en la barra de administración.  
  

## Mover de posición la barra de administración de wordpress

  
Para realizar esta tarea solo debemos agregar la siguiente función en el archivo function.php y editar el código css que contiene dependiendo el lugar donde necesitemos mover la barra de administración.  

**Código :**

```
function custom_move_adminbar() {
    echo '<style type="text/css">
   body {
      margin-top: -28px;
      padding-bottom: 28px;
   }
   body.admin-bar #wphead {
      padding-top: 0;
   }
   body.admin-bar #footer {
      padding-bottom: 28px;
   }
   #wpadminbar {
      top: auto !important;
      bottom: 0;
   }
   #wpadminbar .quicklinks .menupop ul {
      bottom: 28px;
   }
   </style>';
}
add_action( 'admin_head', 'custom_move_adminbar' );
add_action( 'wp_head', 'custom_move_adminbar' );
```

  
  
Si mueves la barra en la parte inferior de tu pantalla, debes tener en cuenta que los menús desplegables de deslizan hacia abajo y puede que no se visualicen, con lo cual tendrás que tocar el css de los sub-menú, mi recomendación es dejarla la cual está, para evitar perdidas de tiempo.  
  

## Cambiar el aspecto visual de la barra de administración de wordpress

  

**Código :**

```
// Editamos el aspecto visual de la barra
function custom_style_adminbar() {
   $adminlogo = '/images/adminlogo.png'; // Especificar ruta (tamaño = 20 x 20 px)
     echo"<style>
         #wpadminbar { background: #000 !important; }
         #wp-admin-bar-wp-logo &gt; .ab-item .ab-icon {
         background: ('URL de la imagen') left top !important;}
     </style>";
   }
add_action('admin_head', 'custom_style_adminbar');
```

Para personalizar la barra de administración solo debemos editar el código css de la barra de administración y colocarlo dentro de la función anterior, si quiere cambiar el logo se coloca en esta función la ruta de la imagen a colocar.  
  

## Desactivar la barra de administración en wordpress 3.3

  
En **wordpress 3.3** los desarrolladores recomiendan y pretenden evitar la desactivación de la barra de administración, o al menos ponerlo un poco más difícil al usuario, ellos dicen que hacen esto por que esta barra de administración tiene información de mucha utilidad para el usuario y además se combina con funciones de header y por ello no recomiendan eliminarla totalmente.  
  
En [wp.tutsplus.com](http://wp.tutsplus.com/tutorials/how-to-disable-the-admin-bar-in-wordpress-3-3/) explican cómo **eliminar la barra de administración de wordpress 3.3**, pueden mirar este tutorial si les interesa eliminar la barra o utilizar alguno de estos pluguins.  

  
*   [Hide Toolbar Plugin](http://wordpress.org/extend/plugins/hide-toolbar-plugin/screenshots/)  
    
*   [WordPress Admin Bar Improved](http://wordpress.org/extend/plugins/wordpress-admin-bar-improved/)  
    

  

## Conclusión

  
A muchos puede parecer estúpido el editar o agregar funcionalidades a esta barra de administración, pero puedo decirles que esto puede sacarte de algún apuro con algún cliente, a los clientes mientras mas fácil le pones las cosas mejor para tí y para él. Esta barra puede servir para agregarles accesos directo a zonas que deben de visitar frecuentemente.  
  
Sólo hay que saber sacarle provecho a estas herramientas y seguro que pueden servirte para algo, espero sea de ayuda y alguna vez puedan utilizarlo.