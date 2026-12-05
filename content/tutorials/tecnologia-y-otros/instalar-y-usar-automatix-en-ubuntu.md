---
title: "Instalar y usar Automatix en Ubuntu"
author: Jorgelig
date: 2006-10-29
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 102932
originalUrl: https://www.cristalab.com/tutoriales/instalar-y-usar-automatix-en-ubuntu-c30211l/
---

Automatix es un gestor de instalaciones de programas "extras". Es la manera más facil de instalar programas en Ubuntu.  
Entre las aplicaciones más importantes que nos ofrece para instalar tenemos:  

*   GFTP  
    
*   Skype  
    
*   Google Picasa  
    
*   Wine  
    
*   VMware player  
    
*   RealPlayer  
    
*   Nvidia Driver  
    
*   Opera  
    
*   amule  
    
*   amsn  
    
*   ThunderBird  
    
*   SUN Java 1.5 JRE  
    
*   Google Earth  
    
*   DVDRiper  
    
*   Flash Player  
    
*   Multimedia Codecs  
    
*   Acrobat Reader  
    
*   Herramientas de programacion: Es un solo paquete, que instala las aplicaciones: Screem, BlueFish,Anjunta,NVU

  

## Instalacion en Ubuntu Edgy

  

![](http://static.flickr.com/119/282592474_1924440df1_o.png)

  
Lo primero que hay que hacer es agregar el repositorio de donde nos descargaremos Automatix, asi que abrimos una consola \[Aplicaciones->Accesorios->Terminal...\] y tecleamos:

**Código :**

```
sudo gedit /etc/apt/sources.list
```

  
Una vez en gedit agregamos la siguiente linea al final del documento:  

**Código :**

```
#Repositorio para descargar Automatix
deb http://www.getautomatix.com/apt edgy main
```

\[Las lineas que tengan # son comentarios ![;)](/foros/images/smiles/icon_wink.gif)\]  
Guardamos y cerramos gedit. Ahora debemos regresar a la terminal para registrar ese repositorio (en realidad no estoy seguro de para que sea, pero es algo así como para que ubuntu lo reconozca como repositorio valido y registrado. Tal vez alguien pueda extender mas de esto), así que en consola ponemos estas lineas:  

**Código :**

```
wget http://www.getautomatix.com/apt/key.gpg.asc
 gpg --import key.gpg.asc
 gpg --export --armor 521A9C7C | sudo apt-key add -
```

  
Ahora toca actualizar los repositorios e instalar Automatix:  

**Código :**

```
sudo apt-get update
sudo apt-get install automatix2
```

  

## Instalación en Ubuntu Dapper

  
Lo primero que hay que hacer es agregar el repositorio de donde nos descargaremos Automatix. Abrimos una consola \[Aplicaciones->Accesorios->Terminal...\] y tecleamos:

**Código :**

```
sudo gedit /etc/apt/sources.list
```

  
Una vez en gedit agregamos la siguiente linea al final del documento:  

**Código :**

```
#Repositorio para descargar Automatix
deb http://www.getautomatix.com/apt dapper main
```

\[Las lineas que tengan # son comentarios ![;)](/foros/images/smiles/icon_wink.gif)\]  
Guardamos y cerramos gedit. Ahora debemos regresar a la terminal para registrar ese repositorio (en realidad no estoy seguro de para que sea, pero es algo asi como para que ubuntu lo reconozca como repositorio valido y registrado; tal vez alguien pueda extender mas de esto), asi que en consola ponemos estas lineas:  

**Código :**

```
wget http://www.getautomatix.com/apt/key.gpg.asc
 gpg --import key.gpg.asc
 gpg --export --armor 521A9C7C | sudo apt-key add -
```

  
Ahora toca actualizar los repositorios e instalar Automatix:  

**Código :**

```
sudo apt-get update
sudo apt-get install automatix2
```

  
[Instalacion en otras distribuciones \[Ingles\]](http://getautomatix.com/wiki/index.php?title=Installation)  

### Les dejo unos screens:

  
Menú de instalaciones:  

![](http://static.flickr.com/80/282592460_9620eabefd.jpg)  
![](http://static.flickr.com/85/282592471_d0f73f5c6a.jpg)