---
title: "Estilo iphone en listados de todos los directorios de apache"
author: tomasdev
date: 2009-04-05
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 10610
originalUrl: https://www.cristalab.com/tutoriales/estilo-iphone-en-listados-de-todos-los-directorios-de-apache-c71120l/
---

Bueno, luego de haber leído el [tip de diciembre7](https://www.cristalab.com/tips/estilo-iphone-para-las-carpetas-de-apache-c68831l/) quería agregar como hacer para que éste funcione en **todos** los listados de directorios, fácilmente, sin usar un _.htaccess_ y una carpeta _\_estilo_ para cada uno. En mi caso particular, lo hice usando **XAMPP**.  
  
Pasos a seguir:  

  
*   1- Bajamos el [.zip](https://www.cristalab.com/images/tips/apache/estilo-iphone/_estilo.zip) que se incluye en el [tip original](https://www.cristalab.com/tips/estilo-iphone-para-las-carpetas-de-apache-c68831l/).  
    
*   2- Descomprimimos en _\_estilo_ dentro de la **carpeta raíz** (es decir la que se muestra por default al ingresar 127.0.0.1 en un navegador).  
    
*   3- Abrimos X:\\ruta-a-xampp\\_apache\\conf\\extra_ donde X es la unidad de disco de instalación de XAMPP (por default, C: en Windows) y ruta-a-xampp precisamente la ruta al directorio de instalación del programa.  
    
*   4- Abrimos el archivo _httpd-autoindex.conf_ con un **editor de texto plano** (notepad/bloc de notas en win)  
    
*   5- Buscamos la línea
    
    **Código :**
    
    ```
    IndexOptions FancyIndexing VersionSort
    ```
    
    y la reemplazamos por la comentamos con **#** al principio, para debajo agregar
    
    **Código :**
    
    ```
    IndexOptions SuppressHTMLPreamble FoldersFirst SuppressRules SuppressLastModified SuppressDescription NameWidth=*
    ```
    
      
    
*   6- Buscamos las lineas
    
    **Código :**
    
    ```
    ReadmeName README.html
    HeaderName HEADER.html
    ```
    
    y las comentamos también para debajo agregar
    
    **Código :**
    
    ```
    ReadmeName /_estilo/footer.html
    HeaderName /_estilo/HEADER.shtml
    ```
    
      
    

  
  
Y listo, ahora todos los directorios sin index, se mostrarán con el estilo iPhone sin necesidad de crear el _.htaccess_ y la carpeta _\_estilo_ para cada uno de ellos.  
  
**NOTA:** esto funciona así, por la primer barra en HeaderName y ReadmeName, sin ella la carpeta _\_estilo_ y sus archivos dependerían del directorio en que uno se encuentra (sería relativo). Al usar la / al principio indicamos que es absoluto (es decir dentro del directorio raíz).