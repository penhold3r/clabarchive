---
title: "Cómo instalar un servidor MySQL y PHP"
author: unknown
date: 2009-07-27
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 36218
originalUrl: https://www.cristalab.com/tutoriales/como-instalar-un-servidor-mysql-y-php-c76624l/
---

Hola a todos,  
  
Vamos a montar un Servidor [PHP](https://www.cristalab.com/tags/php/) y [MySQL](https://www.cristalab.com/tags/mysql/) con el programa XAMPP;  
  
Podéis descargarlo desde aquí: [XAMPP](http://www.apachefriends.org/es/xampp.html)  
  
Como montar un servidor [apache](https://www.cristalab.com/tags/apache/) no es algo muy sencillo (Como algunos ya sabrán) y si ademas necesitamos que por ejemplo [PHP](https://www.cristalab.com/tags/php/), funcione en el servidor, y algún gestor de base de datos también, como MySQL, la cosa se complica bastante mas.  
  
A continuación vamos a explicar como instalar un servidor para PHP (Apache) y MySQL de forma muy fácil y rápida. Además, también se instalaran alguna herramientas muy útiles, como por ejemplo, PHPmyAdmin.  
  
Aquí supongo que ya tendréis descargado el XAMPP.  
Para instalarlo, tan solo tenemos que seguir los pasos de la propia instalación:  
  

![](http://foros.cristalab.com/images/tips/php/servidor/1.gif)

  
  
Sencillo y muy rápido. YA instalado, tendremos frente a nosotros el panel de control de XAMPP.  
Éste nos servirá para poner, parar y administrar en cualquier momento las aplicaciones que queramos.  
  

![](http://foros.cristalab.com/images/tips/php/servidor/2.jpg)

  
  
  
Si todo ha ido bien, ya tenemos instalado nuestro servidor PHP(Apache) y MySQL, pero aun nos falta algo muy importante, ya que por defecto, el administrador de MySQL y el httpacces (donde estarán las webs que guardemos), están sin contraseña y son accesibles vía LAN, cualquiera podría entrar y cambiarnos todo, por lo que vamos a agregarle una contraseña. Para ello nos dirigiremos a la siguiente dirección:  
  
[http://localhost/security/index.php](http://localhost/security/index.php)  
  
Si no se os abre una web donde podáis cambiar la contraseña(como la que os enseñare a continuación), dadle al link que aparece en la página, que será este:  
  
[http://localhost/security/xamppsecurity.php](http://localhost/security/xamppsecurity.php)  
  
Y se os abrirá una web parecida a esta, sino la misma:  
  

![](http://foros.cristalab.com/images/tips/php/servidor/3.gif)

  
  
Ahora ya tenemos todo instalado y configurado.  
  
Para los que nunca hayan utilizado un servidor, han de saber que las webs se han de alojar en la carpeta /httpdocs que estará en la carpeta donde hayamos instalado el xampp, y que para administrar las bases de datos debemos ir a [http://localhost/phpmyadmin.](http://localhost/phpmyadmin.)  
  
Puede que no hayáis querido poner contraseña, si es así el phpmyadmin te dejara paso sin problemas, pero si has puesto clave, deberás ponerla para que te deje entrar.  
  
Espero que os sirva de ayuda..