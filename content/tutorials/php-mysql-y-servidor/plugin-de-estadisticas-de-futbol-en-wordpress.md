---
title: "Plugin de estadísticas de fútbol en WordPress"
author: alessandro15
date: 2013-02-10
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 16491
originalUrl: https://www.cristalab.com/tutoriales/plugin-de-estadisticas-de-futbol-en-wordpress-c109605l/
---

Si tienes un sitio en el que publicas artículos relacionados con deportes, específicamente de fútbol, este [plugin de Wordpress](https://www.cristalab.com/tags/wordpress/) te servirá de gran ayuda. Se llama [Soccer Info.](http://wordpress.org/extend/plugins/soccer-info/) Con esta herramienta puedes añadir la tabla de posiciones, resultados y próximos encuentros de la Liga Española, la Liga Francesa, la Premier Ligue Inglesa, la Serie A Italiana, la Liga Argentina, además de otras 60 ligas de todo el mundo, incluyendo las segundas divisiones de muchos países.  
  
Su uso es muy simple, mediante shortcodes:  
  

![](http://clabie.com/uploads/51193c021a703a5e16000003_m.png)

  
  
En mi caso, pongo los shortcodes en dos columnas, para un resultado más estético:  
  

![](http://clabie.com/uploads/51193c321a703a5e16000004_l.png)

  
  
Esto lo hago usando el siguiente código, que se debe insertar en la pestaña “Texto” del editor de entradas:  
  

**Código :**

```
<div style="display: inline-block; vertical-align: top;">
Posiciones<br>
 
Shortcode Aqui
 
</div>
<div style="display: inline-block; vertical-align: top;">
Resultados<br>
 
Shortcode Aqui
 
</div>
```

  
  
También es posible resaltar un equipo en particular, en caso de que tengas un blog en dedicatoria a esa escuadra. Espero que les sea de utilidad.