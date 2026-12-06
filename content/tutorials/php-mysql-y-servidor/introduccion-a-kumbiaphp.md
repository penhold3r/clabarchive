---
title: "Introducción a KumbiaPHP"
author: henrystivens
date: 2013-08-28
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 16131
originalUrl: https://www.cristalab.com/tutoriales/introduccion-a-kumbiaphp-c111360l/
---

[KumbiaPHP es un framework PHP en español](https://www.cristalab.com/tags/framework/), creado y mantenido por voluntarios que dedican parte de su tiempo a este proyecto que ha ayudado a muchos desarrolladores.  
  

## Qué es KumbiaPHP

  

**www.kumbiaphp.com :**

KumbiaPHP es un framework para aplicaciones web libre escrito en PHP5. Basado en las prácticas de desarrollo web como DRY y el Principio KISS para software comercial y educativo. Kumbiaphp fomenta la velocidad y eficiencia en la creación y mantenimiento de aplicaciones web, reemplazando tareas de codificación repetitivas por poder, control y placer.  
  
KumbiaPHP Framework PHP intenta proporcionar facilidades para construir aplicaciones robustas para entornos comerciales. Esto significa que el framework es muy flexible y configurable.  
  
KumbiaPHP es un esfuerzo por producir un framework que ayude a reducir el tiempo de desarrollo de una aplicación web sin producir efectos sobre los programadores.  

  
  

## Instalar kumbiaPHP

  
Enlace de descarga: [KumbiaPHP 1.0](https://github.com/KumbiaPHP/KumbiaPHP/archive/master.zip) Por ahora es la beta2 pero es muy estable aunque esté en desarrollo.  
  
Descomprimimos todo el contenido del archivo _master.zip_ en la carpeta _establo_ del root de nuestro servidor web (htdocs o www), para comprobar su funcionamiento ingresen a [http://localhost/establo/](http://localhost/establo/) y deben visualizar la bienvenida:  

![](http://l4c.me/fullsize/kumbiaphp-web-app-framework-1377728571.png)

  
  
Si no les funciona verifica que tengas activado _modrewrite_. Voy saltarme algunos conceptos y vamos a la práctica con un ejemplo:  
  
Tenemos la tabla:  

**Código :**

```
CREATE TABLE `pony` (
   `id` INT(10) NOT NULL AUTO_INCREMENT,
   `nombre` VARCHAR(50) NOT NULL',
   `estatura` INT NOT NULL DEFAULT '0',
   `peso` INT NOT NULL DEFAULT '0',
   PRIMARY KEY (`id`)
)
COLLATE='utf8_general_ci'
ENGINE=InnoDB;
```

  
Recuerda configurar los datos de acceso a la base de datos en el archivo: _app/config/databases.ini_.  
  

## Modelos y ActiveRecord

  
Archivo: _pony.php_ en la carpeta models.  

**Código :**

```
<?php
class Pony extends ActiveRecord {
}
```

  
Con esto ya tenemos un modelo que nos permitirá interactuar con la tabla pony de la base de datos.  
  

## El CRUD más rápido del oeste

  
Archivo: _pony\_controller.php_ en la carpeta controllers.  

**Código :**

```
<?php
class PonyController extends ScaffoldController {
    public $model = 'pony';
}
```

  
Con lo anterior **ya disponemos de los formularios para crear, listar, actualizar y eliminar registros de la tabla pony.** ¿Tan rápido? Sí!, y solo llevamos cuatro líneas de código.  
  
Listar [http://localhost/establo/pony/](http://localhost/establo/pony/)  

![](http://l4c.me/fullsize/kumbiaphp-web-app-framework-listar-1377727790.png)

  
  
Crear/Editar [http://localhost/establo/pony/crear/](http://localhost/establo/pony/crear/) / [http://localhost/establo/pony/editar/1](http://localhost/establo/pony/editar/1)  

![](http://l4c.me/fullsize/kumbiaphp-web-app-framework-editar-1377727810.png)

  
  
Ver: [http://localhost/establo/pony/ver/1](http://localhost/establo/pony/ver/1)  

![](http://l4c.me/fullsize/kumbiaphp-web-app-framework-ver-1377727833.png)

  
  
Si quieres modificar una o todas la vistas puedes hacerlo creando los archivos correspondientes dentro de la carpeta _app/views/pony/_ los nombres de los archivos hablan por sí solos:

*   index.phtml  
    
*   crear.phtml  
    
*   editar.phtml  
    

  
  
También puedes crear tus propias plantillas de scaffold, pasate por la carpeta:  

**Código :**

```
app/views/_shared/scaffolds/kumbia
```

  
  
Recuerda que el _sacaffold_ es solo una ayuda, un andamiaje y no hará todo por tí.  
  
¡Hasta el próximo tutorial!  
  
[Web oficial del framework](http://kumbiaphp.com/) - [github oficial](https://github.com/KumbiaPHP)