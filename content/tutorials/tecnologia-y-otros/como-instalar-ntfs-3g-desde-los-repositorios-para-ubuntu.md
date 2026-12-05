---
title: "Como instalar ntfs-3g desde los repositorios para Ubuntu"
author: Jorgelig
date: 2007-02-25
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 32100
originalUrl: https://www.cristalab.com/tutoriales/como-instalar-ntfs-3g-desde-los-repositorios-para-ubuntu-c35475l/
---

No pretendo decirles como [montar una partición NTFS para escritura](https://www.cristalab.com/tips/26881/montar-escribir-y-leer-particiones-ntfs-desde-ubuntu) , porque Soundwave ya se tomó la molestia de hacerla, además como yo soy más famoso y cool, tengo que darle chance ![XD](/foros/images/smiles/icon_lol.gif).  
  
Para instalar ntfs-3g en solo deben seguir estos pasos:  
  
1\. Abrimos el sources.list para agregar un repositorio:  

**Código :**

```
$ sudo gedit /etc/apt/sources.list
```

  
  
Agregamos estas lineas dentro del Sources:  

**Para Ubuntu Edgy :**

deb [http://givre.cabspace.com/ubuntu/](http://givre.cabspace.com/ubuntu/) edgy main main-all  
deb [http://ntfs-3g.sitesweetsite.info/ubuntu/](http://ntfs-3g.sitesweetsite.info/ubuntu/) edgy main main-all  
deb [http://flomertens.keo.in/ubuntu/](http://flomertens.keo.in/ubuntu/) edgy main main-a

  

**Para Ubuntu Dapper :**

deb [http://givre.cabspace.com/ubuntu/](http://givre.cabspace.com/ubuntu/) dapper main main-all  
deb [http://ntfs-3g.sitesweetsite.info/ubuntu/](http://ntfs-3g.sitesweetsite.info/ubuntu/) dapper main main-all  
deb [http://flomertens.keo.in/ubuntu/](http://flomertens.keo.in/ubuntu/) dapper main main-all

  
3\. Instalamos la llave publica  

**Código :**

```
wget http://flomertens.keo.in/ubuntu/givre_key.asc -O- | sudo apt-key add -
```

  
4\. Ahora solo actualizamos los repos:  

**Código :**

```
$ sudo apt-get update
```

  
5\. Ahora toca instalar ntfs-3g  

**Código :**

```
sudo apt-get install ntfs-config
```