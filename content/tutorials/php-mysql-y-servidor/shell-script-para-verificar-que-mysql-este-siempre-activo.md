---
title: "Shell script para verificar que MySQL esté siempre activo"
author: andrewvergel
date: 2014-02-07
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 14324
originalUrl: https://www.cristalab.com/tutoriales/shell-script-para-verificar-que-mysql-este-siempre-activo-c112608l/
---

Hola, en este tutorial quiero compartirles un pequeño script que me ayudó mucho con un VPS con poca memoria ram y un poco de tráfico. El script ayuda a no preocuparte si tu servicio de [MySQL está activo](https://www.cristalab.com/tags/bases_de_datos/) o se quedó sin memoria, la idea es verificar cada dos minutos (este tiempo puedes cambiarlo en tu cronjob) y si en efecto el script detecta que esta caído, el servicio procede a reiniciarlo para que todo vuelva a la normalidad.  
  

![](http://l4c.me/uploads/mysql-1391804463_full550.gif)

  
  
Es recomendable también reiniciar servicios como apache, nginx o php-fpm si los tienes corriendo para liberar memoria ram y luego de esto reiniciar MySQL.  
  
Lo creamos en donde queramos por ejemplo en /home/verificarmysql.sh  
  

**Código :**

```
#!/bin/bash
/usr/bin/mysqladmin ping -pCLAVEMYSQLDEROOT| grep 'mysqld is alive' > /dev/null 2>&1
if [ $? != 0 ]
then
    sudo /etc/init.d/apache2 restart;
    sudo /etc/init.d/nginx restart;
    sudo /etc/init.d/php-fpm restart;
    sudo /etc/init.d/mysql restart;
fi
```

  
  
Ahora lo colocamos en nuestro **crontab -e**  
  

**Código :**

```
*/2 *   * * *   root    sh /home/mysqlisalive.sh
```

  
  
Con esto podemos estar tranquilos de que nuestra base de datos siempre va a estar activa.