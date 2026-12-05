---
title: "Como instalar FileZilla en Ubuntu"
author: Jorgelig
date: 2006-12-06
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 64354
originalUrl: https://www.cristalab.com/tutoriales/como-instalar-filezilla-en-ubuntu-c31995l/
---

Hace poco me enteré que salió la versión FileZilla para Ubuntu, y apenas ahora que la necesito la instalé. Así que les dejo unos cuantos pasos para instalarla cómodamente desde el apt-get ![XD](/foros/images/smiles/icon_lol.gif):  
1\. Abrimos el sources.list para agregar un repositorio:  

**Código :**

```
$ sudo gedit /etc/apt/sources.list
```

  
2\. Agregamos estas lineas dentro del Sources:  

**Código :**

```
##Repositorio para el FileZilla
deb http://3v1n0.tuxfamily.org dapper 3v1n0
```

  
3\. Instalamos la llave publica\*  

**Código :**

```
$ gpg --keyserver subkeys.pgp.net --recv-keys 81836EBF
```

  
\*Aun no entiendo muy bien este rollo de registrar los depos, pero hay que hacerlo ![XD](/foros/images/smiles/icon_lol.gif)  
y como respuesta tendremos algo asi:  

gpg: solicitando clave 81836EBF de hkp servidor subkeys.pgp.net  
gpg: clave 81836EBF: clave pública "Treviño (3v1n0) <[\[email protected\]](/cdn-cgi/l/email-protection)\>" importada  
gpg: no se encuentran claves totalmente fiables  
gpg: Cantidad total procesada: 1  
gpg: importadas: 1  

  
4\. Ahora hay que agregarla:  

**Código :**

```
$ gpg --export --armor 81836EBF | sudo apt-key add -
```

  
Y si todo va bien, pues nos dara un lindo  

OK

  
5\. Ahora solo actualizamos los repos:  

**Código :**

```
$ sudo apt-get update
```

  
6\. Eh instalamos el FileZilla  

**Código :**

```
$ sudo apt-get install filezilla
```

  
Si los repositorios están bien actualizados y seguimos los pasos correctamente, debe mostrarnos este mensaje y enseguida comenzara a descargar e instalar ![XD](/foros/images/smiles/icon_lol.gif)  

Leyendo lista de paquetes... Hecho  
Creando árbol de dependencias  
Leyendo información de estado... Hecho  
Se instalarán los siguientes paquetes extras:  
libwxbase2.6-0 libwxgtk2.6-0  
Se instalarán los siguientes paquetes NUEVOS:  
filezilla libwxbase2.6-0 libwxgtk2.6-0  
0 actualizados, 3 se instalarán, 0 para eliminar y 5 no actualizados.  
Necesito descargar 4327kB de archivos.  
Se utilizarán 12.8MB de espacio de disco adicional después de desempaquetar.  
¿Desea continuar \[S/n\]? S

  
  
Salu2