---
title: "Cómo colocar acentos y caracteres especiales en tu web"
author: unknown
date: 2008-09-02
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 119088
originalUrl: https://www.cristalab.com/tutoriales/como-colocar-acentos-y-caracteres-especiales-en-tu-web-c60502l/
---

Como respuesta [a una pregunta del foro](https://www.cristalab.com/foros/t60474_acentos-en-php-mysql-y-ajax.html) realmente frecuente, me dispongo a escribir este mini-[tip](https://www.cristalab.com/tips/).  
Una de las tareas mas desagradables que nos solemos encontrar los desarrolladores web, es la de conseguir que los malditos acentos se vean como deberían en nuestra web.  
  
En mi experiencia no existe una receta única, así es que propondré las que a mi me han funcionado. La mayoría están basadas en usar el juego de caracteres **[utf-8](https://es.wikipedia.org/wiki/UTF-8)**:  

  
2.  Imprescindible colocar en el header de nuestro documento html el conjunto de caracteres que estamos usando. Aquí lo declaramos en la cuarta línea:  
      
    
    **Código :**
    
    ```
    <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
    <html xmlns="http://www.w3.org/1999/xhtml" xml:lang="es" lang="es">
    <head profile="http://gmpg.org/xfn/11">
    <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
    <title>Mi web Mola</title>
    </head>
    <body>
    
    </body>
    </html>
    ```
    
      
      
    
3.  Elegir para la codificación de nuestras tablas y campos el juego de caracteres utf-8.  
    
4.  Para los afortunados que usan PHP, cuando lo anterior falle, pueden usar la la función [htmlentities,](http://es.php.net/manual/es/function.htmlentities.php) la cual transforma los caracteres especiales en html (la mayoría de las veces, pero no siempre).  
    
5.  Me sucedió una ves con una DB MYSQL alimentada desde otra DB MSSQL (con un juego de caracteres que prefiero olvidar) que nada de esto sirvió, hasta que usé las funciones [Text Helper](http://codeigniter.com/user_guide/helpers/text_helper.html) del framework para PHP [Codeigniter](http://codeigniter.com/) **ascii\_to\_entities()**.  
    
6.  Usar un buen editor de texto que genere archivos con la codificación adecuada. Actualmente uso [Ultraedit](http://www.ultraedit.com/). También me ha dado buenos resultados el viejo [Editplus](http://editplus.com/).  
    
7.  Cuando todo falle y ya no halla mas remedio, escribir directamente [en html los caracteres especiales](http://www.desarrolloweb.com/articulos/11.php).  
    

  
  
Espero les sea de utilidad.