---
title: "Instalación de CodeKa, sistema web de facturación"
author: Distriker
date: 2009-12-02
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 41933
originalUrl: https://www.cristalab.com/tutoriales/instalacion-de-codeka-sistema-web-de-facturacion-c81500l/
---

**[Codeka](http://www.codeka.net/)** es un sistema de facturación programado en [php](https://www.cristalab.com/tags/php/). Este sistema es capaz de crear nuevos clientes, añadir artículos, vender, posee tesorería, proveedores y demás secciones bastante utiles para cualquier negocio.  
  

## CodeKa, software open source para facturar en linea

  
La instalación de CodeKa es lo que yo llamaría un tanto antigua, ya que no tiene archivo de instalación (típico install.php), si no que hay que instalarlo mediante un SQL que te trae y editar el archivo de configuración.  
  

![](http://farm3.static.flickr.com/2620/4128505142_2da8387500_o.jpg)

  

## Instalación de la Base de Datos

  
Aunque antigua la instalación, no es nada complicada, sería posible hacerla con los ojos cerrados. Lo único que hay que hacer es ir a tu phpMyAdmin e importar el archivo **.sql** llamado **basededatos.sql**.  
  
Si se subió bien, habrá creado todas las tablas, una vez echo este paso, pasamos al siguiente.  
  

### Configuración de CodeKa

  
Simplemente hay que editar el archivo config.php y poner los datos que te indican:  
  

**Código :**

```
<?php

$Usuario="usuario"; 
$Password="contraseña";

$Servidor="servidor"; 

$BaseDeDatos="nombre de la base de datos";

?>
```

  
No se ni para que diablos pongo el ejemplo arriba, si es que mas claro no puede estar, ¿verdad?  
  

## Darle permisos de escritura

  
Y como ultimo paso hay que darle permisos CHMod 777 al CodeKa.  
  

![](http://l4c.me/uploads/codeka-sistema-de-facturacion-web-1259738234_full550.jpg)

  
Como veréis, mas sencillo imposible, y encima, un buen soft.  
  
Saludos