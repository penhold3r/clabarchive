---
title: "Cómo desactivar el autoguardado de revisiones en Wordpress"
author: M@U
date: 2009-04-02
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 20539
originalUrl: https://www.cristalab.com/tutoriales/como-desactivar-el-autoguardado-de-revisiones-en-wordpress-c71014l/
---

Me acorde de este sencillo truco leyendo un [Tip](https://www.cristalab.com/tips/) publicado recientemente por [Ray](https://www.cristalab.com/usuario/66700-ray), que trataba cómo [aumentar la velocidad de carga de un blog en WordPress](https://www.cristalab.com/tips/como-aumentar-la-velocidad-de-carga-de-tu-blog-en-wordpress-c70880l/). Mas exactamente por una inconformidad que comento [Phoxer](https://www.cristalab.com/usuario/18975-phoxer) que por defecto ocurre en [Wordpress](https://www.cristalab.com/tags/wordpress/) y es su molesto autoguardado de revisiones al momento de redactar un post, llenando de basura la [BD](https://www.cristalab.com/tags/bases_de_datos/).  
  

![](https://www.cristalab.com/images/tips/wordpress/no-autoguardado/no-autoguardado01.jpg)

  
  
Como dije, es un truco realmente sencillo ya que solamente debes añadir en el archivo **wp-config.php** la siguiente linea:

**Código :**

```
define('WP_POST_REVISIONS', false);
```

La cual se encargara de remover la acción de autoguardado que esta por defecto, finalmente si deseas borrar de una manera igual de fácil toda esa basura ya creada puedes correr la siguiente consulta en tu base de datos MySQL:

**Código :**

```
DELETE a,b,c
FROM wp_posts a
LEFT JOIN wp_term_relationships b ON (a.ID = b.object_id)
LEFT JOIN wp_postmeta c ON (a.ID = c.post_id)
WHERE a.post_type = 'revision'
```

Con esto, ademas de haberte librado de un problema tan común y molesto del que muchos usuarios de WordPress se quejan, estarás contribuyendo a revertir el daño causado por el calentamiento global.