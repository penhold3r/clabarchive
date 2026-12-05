---
title: "Instalar servidor SVN en Debian"
author: andrewvergel
date: 2012-01-23
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 23621
originalUrl: https://www.cristalab.com/tutoriales/instalar-servidor-svn-en-debian-c103484l/
---

Buenas tardes, a todos los de la comunidad de Cristalab en esta oportunidad les escribo este [tutorial](https://www.cristalab.com/tutoriales/) para explicar como instalar un [servidor](https://www.cristalab.com/tags/servidores/) de [SVN](https://www.cristalab.com/tags/subversion/) en nuestros servidores en [Linux](https://www.cristalab.com/tags/linux/) con la distribución [Debian](https://www.cristalab.com/tags/debian/).  
  

**Wikipedia :**

**Subversion** es un sistema de control de versiones diseñado específicamente para reemplazar al popular CVS. Es software libre bajo una licencia de tipo Apache/BSD y se le conoce también como svn por ser el nombre de la herramienta utilizada en la línea de órdenes.

  
  

![](http://l4c.me/uploads/subversionlogo-384x332-1327424089_full550.png)

  
  
  

## Instalación

  
**1\. Instalamos el servidor de svn en nuestro servidor**  

**Código :**

```
su
apt-search cache subversion
apt-get install subversion
```

  
  
2\. Luego de instalar Subversion, seguimos a crear el demonio subversion en el servidor, es simplemente apuntar el servicio svn a una carpeta dentro de nuestro servidor, yo por lo general la coloco en /var/subversion/; creo una carpeta llamanda subversion dentro de /var/.  
  

**Código :**

```
cd /var
mkdir subversion
```

  
  
3\. Crear repositorios para nuestro codigo, ahora nos toca crear **Repositorios** para cada uno de nuestros proyectos, vamos a crear un proyecto que se llame **cristalab** y queremos que este tenga subversion. Ahora creamos el repositorio:  
  

**Código :**

```
svnadmin create /var/subversion/cristalab
```

  
  
4\. Arrancar el Servicio SVN, ahora que ya tenemos al menos un repositorio procedemos a arrancar el servicio de svn, para poder accesar desde eclipse, aptana, etc. Esto nos permitirá levantar el servicio svn de todos nuestros repositorios.  
  

**Código :**

```
svnserve -d -r /var/subversion/
```

  
  
Ahora podremos accesar al servicio local o remotamente  
svn://127.0.0.1/cristalab  
  

Este acceso es local, puedes sustituir 127.0.0.1 por la ip de tu servidor o nombre de dominio.

  
  
  

### Listo ya tenemos el svn?

  
  
\- Si pero, faltaria la configuración de acceso a los repositorios, vamos a ver como se hace una configuración basica.  
  
**Configuración Basica de Acceso al SVN**  
  
**Archivos a tener en cuenta**  
\- /var/subversion/cristalab/conf/svnserve.conf =  
**Configuración general del Svn, con esta configuración estamos diciendo que:**  
\- Los accesos anonimos no los permitimos  
\- Los usuarios autenticados tienen permisos de Lectura y Escritura  
\- El archivo de la base de datos de passwords es passwd (/var/subversion/cristalab/conf/passwd)  
  

**Código :**

```
nano /var/subversion/cristalab/conf/svnserve.conf
```

  
  

**Código :**

```
[General] //debe quedar con estas lineas en el mismo orden
anon-access = none
auth-access = read
auth-access = write
password-db = passwd
```

  
  
Guardamos y salimos.  
  
5\. Ahora que ya tenemos la configuración basica del svn, vamos a darle acceso a algun usuario, en este caso al usuario: freddie con la clave: stopsopa  
  

**Código :**

```
nano /var/subversion/cristalab/conf/passwd
```

  
  

**Código :**

```
[users]
freddie = stopsopa
```

  
  
Guardamos y salimos.  
  
Ahora ya tenemos un servidor SVN con una configuaración basica de autenticación de usuario.  
  
Espero que les sirva de ayuda esta información y estoy a la orden para cualquier duda.  
  
![:D](/foros/images/smiles/icon_sunrise.gif)  
@andrewvergel