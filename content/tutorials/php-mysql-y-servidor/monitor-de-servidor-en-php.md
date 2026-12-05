---
title: "Monitor de servidor en PHP"
author: joarobles
date: 2009-12-02
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 21903
originalUrl: https://www.cristalab.com/tutoriales/monitor-de-servidor-en-php-c81393l/
---

Hace unos días me surgió la necesidad de **monitorear el estado de un servidor** (si esta UP o DOWN) y recibir notificaciones via e-mail cuando se cayera. Probé un par de servicios gratuitos, pero sólo realizaban comprobaciones cada 30 minutos, por ejemplo.  
  
Entonces se me ocurrió hacerlo por mí mismo, y conseguí realizarlo utilizando un servidor de hosting gratuito como 00webhost, realizando comprobaciones cada 5 minutos y notificando las caídas via e-mail al instante.  
  

## Código de PHP para monitoreo de servidores

  
Debemos crear una cuenta de usuario gratuita en 00webhost.com. No es necesario que registremos un dominio .com personalizado, simplemente utilizamos un subdominio de los que nos proveen. Una vez creada la cuenta, vamos a generar un archivo [PHP](https://www.cristalab.com/tags/php/) llamado **monitor.php** que se encargue de verificar el estado del sitio y envie un e-mail de notificacion si esta caido.  

**Código :**

```
<?php
 
   require_once ('Libmail.class.php');
 
   // Function to check response time
   function pingDomain($domain){
      $starttime = microtime(true);
      $file      = fsockopen ($domain, 80, $errno, $errstr, 10);
      $stoptime  = microtime(true);
      $status    = 0;
 
      if (!$file) $status = -1;  // Site is down
      else {
         fclose($file);
         $status = ($stoptime - $starttime) * 1000;
         $status = floor($status);
      }
      return $status;
   }
 
   // notificamos via email
   if (pingDomain('www.cordobalquila.com.ar') < 0) {
      $m= new Mail;
      $m->From("[email protected]");
      $m->To("[email protected]");
      $m->Subject("El sitio www.cordobalquila.com.ar esta caido");
 
      $message= "El sitio esta caido";
      $m->Body($message);
      $m->Send();
   }
?>
```

  

## [Cron](https://www.cristalab.com/tips/automatizar-tareas-del-servidor-con-crontab-c46613l/) Jobs en tu servidor web

  
La parte mas importante, planificar la tarea para que el servidor realice esta comprobacion cada cierto período de tiempo. Lo positivo es que 00webhost nos permite planificar tareas hasta en intervalos de 5 minutos, que es lo que considero bastante apropiado.  
  
Desde nuestro panel de administración de la cuenta, vamos a la opción **Cron Jobs** y asignamos intervalos de 5 minutos a la ejecución del comando:

**Código :**

```
php -f RUTA_DEL_ARCHIVO/monitor.php
```

  
  
¡Listo, eso es todo! Ahora bien, podemos jugar un poco con este modelo para comprobar el estado de múltiples sitio, guardar stats en una base de datos, etc, etc, etc. Código fuente completo y listo con instrucciones detalladas en [mi blog](http://labs.reweb.com.ar/60-monitor-de-servidor-en-php).