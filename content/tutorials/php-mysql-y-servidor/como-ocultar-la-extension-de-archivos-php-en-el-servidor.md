---
title: "Cómo ocultar la extensión de archivos PHP en el servidor"
author: jripper
date: 2007-10-12
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 47124
originalUrl: https://www.cristalab.com/tutoriales/como-ocultar-la-extension-de-archivos-php-en-el-servidor-c46949l/
---

Bueno compañeros aquí les traigo un útil [tip](https://www.cristalab.com/tips/) en cuanto a la seguridad de [php](https://www.cristalab.com/tips/tags/php) nos referimos.  
  
En este caso solo basta configurar nuestro servidor web o mediante una directiva **.htaccess** o en el archivo de configuración de [apache](https://es.wikipedia.org/wiki/Servidor_HTTP_Apache).  
  
Para este fin vamos a utilizar extensiones de archivos para ocultar nuestros archivos php.  
  
Para ellos hacemos lo siguiente:  
  

**Código :**

```
# Hacer que el codigo PHP parezca como otro tipo de codigo
AddType application/x-httpd-php .asp .py .pl
```

  
  
o esto:  
  

**Código :**

```
# Hacer que el codigo PHP parezca como de tipos desconocidos
AddType application/x-httpd-php .bop .foo .133t
```

  
  
Recuerden que esto lo puedes hacer en tu archivo de configuración de apache o en una directiva **.htaccess**  
  
Espero les sirva..!