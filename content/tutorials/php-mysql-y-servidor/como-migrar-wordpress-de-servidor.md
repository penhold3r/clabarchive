---
title: "Cómo migrar Wordpress de servidor"
author: kakashi2000
date: 2014-01-17
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 53337
originalUrl: https://www.cristalab.com/tutoriales/como-migrar-wordpress-de-servidor-c112447l/
---

Hola a todos! En esta ocasión, quiero compartirles a ustedes este pequeño tutorial por si alguien trabaja con esta herramienta tan eficaz como lo es Worpress.  
  
A muchos les ha pasado que no saben o no tienen idea de [cómo migrar Wordpress a otro servidor](https://www.cristalab.com/tags/wordpress/), o bien a quienes ya lo hicieron y no les aparece el sitio igual a como lo tenían ya instalado, pues aquí les explico cómo hacerlo. Espero les sirva.  
  

![](http://clabie.com/uploads/52ded80db996eb9f1f000006_l.jpg)

  
  
Antes de comenzar a realizar el cambio tienes que tener lo siguiente en tu nuevo servidor donde se alojará el paquete WP.  
  

*   Acceso a la base de datos nueva (phpMyAdmin)  
    
*   Acceso FTP al servidor nuevo\[/i\]  
    

  

¡Recuerda que el nuevo servidor debe cumplir los requisitos de WordPress!

  
  
Una vez tengamos todo esto vamos al servidor antiguo para realizar los siguientes respaldos:  

*   Respaldo del directorio wp-content(ALL)  
    
*   Respaldo del BD desde phpMyAdmin(ALL)  
    
*   Respaldo del archivo wp-config (Directorio Raiz)  
    

  
  
Este método se usa en caso de que el dominio cambie, el script hace un barrido de todas las urls y las cambia por la nueva que tu pongas.  
  
Ocuparemos este script que se correrá en la BD en el servidor nuevo.  

**Código :**

```
UPDATE wp_options SET option_value = REPLACE ( option_value, 'dominioantiguo.com', 'dominionuevo.com' );

UPDATE wp_posts SET guid = REPLACE ( guid, 'dominioantiguo.com', 'dominionuevo.com' );

UPDATE wp_posts SET post_content = REPLACE ( post_content, 'dominioantiguo.com', 'dominionuevo.com' );

UPDATE wp_postmeta SET meta_value = REPLACE ( meta_value, 'dominioantiguo.com', 'dominionuevo.com' );
```

  
  
Ya con esto podemos empezar a realizar el cambio de nuestro sitio al nuevo servidor. Iremos por partes! ![:wink:](/foros/images/smiles/icon_wink.gif)  
  

## Empezar a migrar Wordpress

  
  

### Importar la BD

  
Comenzaremos por importar en el servidor nuevo, el archivo **.sql** del respaldo que obtuvimos del servidor antiguo.  
  

![](http://clabie.com/uploads/52ded837b996eb9f1f000007_m.jpg)

  
  

### Información de la carpeta wp-content

  
Crea un usuario de FTP de tu servidor nuevo para poder transferir todo el contenido del sitio. Lo puedes hacer desde tu Cpanel del Hosting. Una vez lo tengas empieza por pasar la información.  
  

Antes de hacer esto deber subir los archivo primero de WP nuevo, descargarlo de la siguiente liga  
[http://es.wordpress.org/wordpress-3.8-es\_ES.zip](http://es.wordpress.org/wordpress-3.8-es_ES.zip)

  
  
Utiliza cualquier cliente de FTP, yo uso normalmente [Filezilla Client](https://filezilla-project.org/).  
  

![](http://clabie.com/uploads/52ded86cb996eb9f1f000008_m.jpg)

  
  

### Editar el archivo wp-config

  
Este archivo te ayudará a saber que nombre tenía la BD anterior y qué datos de conexión utilizaba, esto con la finalidad de querer subir este archivo al servidor nuevo, pero para esto tienes que tener los mismos datos de conexión y nombre de la BD en el servidor nuevo, si no es así solo cambia los datos en el archivo.  

**Código :**

```
<?php
/** 
 * Configuración básica de WordPress.
 *
 * Este archivo contiene las siguientes configuraciones: ajustes de MySQL, prefijo de tablas,
 * claves secretas, idioma de WordPress y ABSPATH. Para obtener más información,
 * visita la página del Codex{@link http://codex.wordpress.org/Editing_wp-config.php Editing
 * wp-config.php} . Los ajustes de MySQL te los proporcionará tu proveedor de alojamiento web.
 *
 * This file is used by the wp-config.php creation script during the
 * installation. You don't have to use the web site, you can just copy this file
 * to "wp-config.php" and fill in the values.
 *
 * @package WordPress
 */

// ** Ajustes de MySQL. Solicita estos datos a tu proveedor de alojamiento web. ** //
/** El nombre de tu base de datos de WordPress */
define('DB_NAME', 'nombre_de_la_Base_de_datos');

/** Tu nombre de usuario de MySQL */
define('DB_USER', 'usuario');

/** Tu contraseña de MySQL */
define('DB_PASSWORD', 'password');

/** Host de MySQL (es muy probable que no necesites cambiarlo) */
define('DB_HOST', 'localhost');

/** Codificación de caracteres para la base de datos. */
define('DB_CHARSET', 'utf8');

/** Cotejamiento de la base de datos. No lo modifiques si tienes dudas. */
define('DB_COLLATE', '');

/**#@+
 * Claves únicas de autentificación.
 *
 * Define cada clave secreta con una frase aleatoria distinta.
 * Puedes generarlas usando el {@link https://api.wordpress.org/secret-key/1.1/salt/ servicio de claves secretas de WordPress}
 * Puedes cambiar las claves en cualquier momento para invalidar todas las cookies existentes. Esto forzará a todos los usuarios a volver a hacer login.
 *
 * @since 2.6.0
 */
define('AUTH_KEY', '!XAu<D122G}*9`=iq|v>1zitFX>GG~3@0z&$TQt3kWl{}vhCh& g9A6*] g5Sek_'); // Cambia esto por tu frase aleatoria.
define('SECURE_AUTH_KEY', 'nxR[h|>Z~oFDFA/CVxj++gnb6gg+G@?#6[>M[;2Tgzju6$/:y@Gx3=F3W4+57iml'); // Cambia esto por tu frase aleatoria.
define('LOGGED_IN_KEY', '34)k2B-}*;3(zR-ptQo-kUc/f*Jm39U.Eh<@T-Lq[u<r[s.Ct%KTd6sBEkmUl$L<'); // Cambia esto por tu frase aleatoria.
define('NONCE_KEY', 'M+6!G*K.`x*@C}D`*-|.kHalj]!+InWB*j*0tB#Z^{!G{6q8)0gP%&c M$A8}4ql'); // Cambia esto por tu frase aleatoria.
define('AUTH_SALT', 'B|q0Rus!K[{hEoQpr|u2f!-,{W=7`iGK$+`S|a}@Q3Qj)tAV024a:mmcrE_v_13U'); // Cambia esto por tu frase aleatoria.
define('SECURE_AUTH_SALT', '9$VST;@*?LP:gm3AxSfCC wwo:ce&J#?n/v0|bb`pJC{:3~NS~}LHC5|| [5V-_m'); // Cambia esto por tu frase aleatoria.
define('LOGGED_IN_SALT', '8=8iX6)O}|Hr;CIUrbC3*?a2ueMq<Yk+^(7v>yxZ$bWH|Wn<!eI3.9Ko/EZ)vB$-'); // Cambia esto por tu frase aleatoria.
define('NONCE_SALT', '*mMrFHL??D4n=_8U6%-wLV?PX3OwIc>int?SU%t.?~AtV2?OF41uOep$xrH{Ldij'); // Cambia esto por tu frase aleatoria.

/**#@-*/

/**
 * Prefijo de la base de datos de WordPress.
 *
 * Cambia el prefijo si deseas instalar multiples blogs en una sola base de datos.
 * Emplea solo números, letras y guión bajo.
 */
$table_prefix  = 'tbl_';

/**
 * Idioma de WordPress.
 *
 * Cambia lo siguiente para tener WordPress en tu idioma. El correspondiente archivo MO
 * del lenguaje elegido debe encontrarse en wp-content/languages.
 * Por ejemplo, instala ca_ES.mo copiándolo a wp-content/languages y define WPLANG como 'ca_ES'
 * para traducir WordPress al catalán.
 */
define('WPLANG', 'es_ES');

/**
 * Para desarrolladores: modo debug de WordPress.
 *
 * Cambia esto a true para activar la muestra de avisos durante el desarrollo.
 * Se recomienda encarecidamente a los desarrolladores de temas y plugins que usen WP_DEBUG
 * en sus entornos de desarrollo.
 */
define('WP_DEBUG', false);

/* ¡Eso es todo, deja de editar! Feliz blogging */

/** WordPress absolute path to the Wordpress directory. */
if ( !defined('ABSPATH') )
   define('ABSPATH', dirname(__FILE__) . '/');

/** Sets up WordPress vars and included files. */
require_once(ABSPATH . 'wp-settings.php');
?>
```

  
  
Una vez tengas realizado esto, tu sitio debería estar igual a como lo tenías en el antiguo server. ![:wink:](/foros/images/smiles/icon_wink.gif)  
  

![](http://clabie.com/uploads/52ded8a3b996eb9f1f000009_m.jpg)

  
  
Espera les haya gustado y les sirva de mucho para todos aquellos que lo necesiten. ![:cool:](/foros/images/smiles/icon_cool.gif)