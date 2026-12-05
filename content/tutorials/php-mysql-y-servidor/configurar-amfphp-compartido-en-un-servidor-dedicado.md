---
title: "Configurar AMFPHP Compartido en un Servidor Dedicado"
author: jhony192
date: 2005-08-05
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 44308
originalUrl: https://www.cristalab.com/tutoriales/configurar-amfphp-compartido-en-un-servidor-dedicado-c113l/
---

Antes de iniciar, si no sabes nada de AMFPHP pueden consultar los siguientes tutoriales.

[**Tutorial de instalación de Flash Remoting y AMFPHP**](https://www.cristalab.com/tutoriales/102/tutorial_de_instalacion_de_flash_remoting_y_amfphp)  
[**Tutorial de inducción e instalación de Flash Remoting y AMFPHP**](https://www.cristalab.com/tutoriales/87/tutorial_de_induccion_e_instalacion_de_flash_remoting_y_amfphp)

### Introducción

Primero que nada hay que aclarar que se requieren permisos de ROOT (superusuario) para poder acceder al archivo de configuración del apache.  
Entramos a travez de la consola SSH o por nuestra consola local ( en caso de estarlo montando en un servidor local).

### Montando AMFPHP sobre un dominio.

Creas una carpeta en tu dominio principal llamada remoting; luego dentro de ella metes la carpeta flashservices y creas el archivo gateway.php; si no entienden nada de esto, deben leer los dos tutoriales referenciados al inicio.  
Quedara algo similar a esto:

![](/images/tutos/sharedamf/img1.jpg)

En el archivo _gateway.php_ imagino que tienes algo como esto:

```
<?php
	include "./remoting/flashservices/app/Gateway.php";
	$gateway = new Gateway();
	$gateway->setBaseClassPath("./remoting/flashservices/services/");
	$gateway->service();
?>
```

Si es el caso debes probarlo conectando a la siguiente dirección:  
_**http://<dominioactual>/remoting/gateway.php**_

Donde <**dominioactual**\> será el dominio donde has creado la carpeta remoting.

### Configurando el Gateway.php

Luego de estar seguro de que el gateway funciona correctamente procedemos a editar el gateway.php; abres nuevamente el gateway.php y cambias todo el codigo por lo siguiente:

```
<?
	include("/ruta/remoting/flashservices/app/Gateway.php");
	$gateway = new Gateway();
	$gateway->setBaseClassPath($_SERVER['DOCUMENT_ROOT']."/services/");
	$gateway->service();
?>
```

Donde **ruta** será la Ruta Completa del Archivo. en caso de no conocerla puedes crear un archivo en la carpeta remoting con las siguiente linea:

```
<?=realpath('.')?>
```

### Editando el Archivo de Configuración de Apache

Ahora buscamos el archivo httpd.conf que generalmente esta ubicado en la carpeta conf dentro de la carpeta del apache.  
lo abrimos:

_**/etc/apache/**conf/httpd.conf_  
Donde **/etc/apache/** será la ruta de tu apache.

Luego de tenerlo abierto nos vamos a la ultima linea posiblemente hayan otros includes.  
Si no los hay simplemente subimos antes de los virtualhost. es muy impotante que sea antes de los virtualhosts si configuraste tu propio server sabes de que hablo, si no lee un poco y pregunta en el foro.  
Pegamos el siguiente codigo:

```
Alias /gateway.php "/ruta/remoting/gateway.php"
<Directory "/ruta/remoting/">
   AllowOverride None
   Options -Indexes
   php_admin_flag safe_mode off
   Order allow,deny
   Allow from all
 <IfModule sapi_apache2.c>
   php_admin_flag engine on
   php_admin_value open_basedir "/rutabase:/tmp"
 </IfModule>
</Directory>
```

Donde **rutabase** será la ruta donde estan las carpetas de los dominios.  
En cPanel la ruta de un dominio seriá asi: /home/<usuario>/public\_html/ entonces **rutabase** seria la siguiente: /home/  
En Plesk la ruta de un dominio seria asi: /home/httpd/vhosts/<dominio>/httpdocs/ entonces **rutabase** seria la siguiente: /home/httpd/vhosts/

Ejemplo Simulado:

![](/images/tutos/sharedamf/img2.jpg)

Ahora ya esta listo, solo falta probarlo.  
En cualquiera de los dominios del servidor creamos una carpeta llamada **services** y dentro metemos las clases que normalmente habriamos guardado en  
/flashremoting/services/

Ahora conectamos a http://<dominio>/gateway.php y debe conectar tal y como antes.