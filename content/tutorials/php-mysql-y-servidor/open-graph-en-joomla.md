---
title: "Open Graph en Joomla"
author: juliopari
date: 2011-05-21
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 15804
originalUrl: https://www.cristalab.com/tutoriales/open-graph-en-joomla-c97873l/
---

Open Graph es un estándar de etiquetas meta para que al compartir enlaces en redes sociales, estas entiendan el titulo, la foto miniatura y otros metadatos de una URL.  
  
He desarrollado un componente para [Joomla](https://www.cristalab.com/tags/joomla/) de nombre _Symfony_ y le he agregado una vista llamada _ebooks_. A dicha vista he colocado los tags de [Open Graph](http://ogp.me/) utilizando el API de Joomla(JFactory):  
  
**Paso 1**: En una de las vistas del componente agregamos los tags de Open Graph.  
**Archivo: /components/com\_symfony/views/ebooks/tmpl/default.php**  

**Código :**

```
<?php
$document = & JFactory::getDocument();

$document->addCustomTag( '<meta property="og:title" content="The Rock"/>' );
$document->addCustomTag( '<meta property="og:type" content="movie"/>' );
$document->addCustomTag( '<meta property="og:url" content="http://www.imdb.com/title/tt0117500/"/>' );
$document->addCustomTag( '<meta property="og:image" content="http://ia.media-imdb.com/rock.jpg"/>' );
$document->addCustomTag( '<meta property="og:site_name" content="IMDb"/>' );
$document->addCustomTag( '<meta property="og:description" content="A group of U.S. Marines, under command of a renegade general, take over Alcatraz and threaten San Francisco Bay with biological weapons."/>' );
?>
```

  
  
Como muestra la imagen:  
![](https://www.cristalab.com/images/tutoriales/open-graph-joomla/open-graph-joomla01.png)  
  
**Paso 2**: Ejecutamos la vista creada  
![](https://www.cristalab.com/images/tutoriales/open-graph-joomla/open-graph-joomla02.png)  
  
**Paso 3**: Revisar que los tags se han generado correctamente  
![](https://www.cristalab.com/images/tutoriales/open-graph-joomla/open-graph-joomla03.png)