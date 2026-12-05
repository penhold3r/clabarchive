---
title: "Instalación de Plugin iG:Syntax Hiliter para WordPress"
author: La100rra
date: 2006-08-01
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 34422
originalUrl: https://www.cristalab.com/tutoriales/instalacion-de-plugin-igsyntax-hiliter-para-wordpress-c26765l/
---

Para quienes nunca han instalado un plugin en WordPress, lo normal es que descargues el plugin, descomprimas en tu ordenador en un directorio cualquiera y después lo subes vía FTP al sitio, en el siguiente directorio **"../wp-content/plugins/"**, para finalmente activarlo desde el panel de administración.  
  
Ok, éso es lo que normalmente hacemos para instalar la mayoría de los plugins de wordpress, pero existen otros que son un poco más complicados, como el que a continuación voy a describir.  
  
**Plugin iG:Syntax Hiliter V 3.5**.  
  
Características.  

*   Sirve para que puedas mostrar código en tus post.  
    
    Muestra el número de línea y además lo colorea.
    
      
    
*   Tipos de código.  
    *   ActionScript  
        
    *   ASP  
        
    *   C  
        
    *   C++  
        
    *   C#  
        
    *   CSS  
        
    *   DELPHI  
        
    *   HTML  
        
    *   JAVA  
        
    *   JavaScript  
        
    *   MySQL  
        
    *   PERL  
        
    *   PHP  
        
    *   PYTHON  
        
    *   RUBY  
        
    *   SMARTY  
        
    *   SQL  
        
    *   Visual Basic  
        
    *   VB.NET  
        
    *   XML

  
  
Instalación:  
  

*   [Descargar el plugin](http://www.igeek.info/download.php?file=1).  
    
*   Descomprimir el archivo _**iG\_Syntax\_Hiliter.zip**_  
    
*   Una vez que descomprimes el archivo, te generará la carpeta **"iG-Syntax Hiliter"**.  
    ![](http://static.flickr.com/46/130254732_d4c7dae46c_o.jpg)  
    Dentro de la que encontrarás lo siguiente:  
    ![](http://static.flickr.com/53/130251833_39c9488167_o.jpg)  
    
*   La Carpeta llamada **"ig\_syntax hiliter plugin"** (_nótese que está con minúsculas_) es la que hay que subir al sitio y colocarla en el directorio **_"../wp-content/plugins/"_**.  
    

  
Configuración:  
  

*   A continuación tienes que ir a tu panel de administración de WordPress y seleccionando la ceja **_"Opciones"_** te aparecerá la ceja **_"IG:Syntax Hiliter"_**.

  
![](http://static.flickr.com/46/130293259_46e1746cc9_o.jpg)  
  

*   Al seleccionar la ceja **_"IG:Syntax Hiliter"_** te aparecen las opciones a configurar:

  
![](http://static.flickr.com/58/203731701_5d131f91c1_o.png)  

**1.- Show Plain Text Code Option**:  

Esta opción te sirve para elegir si muestras o no un botón **"PLAIN TEXT"**.

  
![](http://static.flickr.com/55/130391982_3b6a4fdc0c.jpg)  
  

**2.- Show Plain Text Code In**:  
  

En caso de elegir (_en la opción No. 1_) que **si** muestre el botón **"PLAIN TEXT"**, tienes la opción de que al presionarlo te muestre texto plano dentro de la misma ventana o en una ventana nueva (popup) como se vé en la siguiente imágen.

  
![](http://static.flickr.com/50/130432490_02b24dde31.jpg)  
  

**3.- Show Language Name**:  
  

Esta opción sirve para que muestre el tipo de lenguaje o no.

  
![](http://static.flickr.com/51/130435995_bfe1618872.jpg)  
  

**4.- Hilite Code in Comments**:  
  

Aquí eliges si quieres mostrar o no, código en los comentarios.

  
  

**5.- Show Line Numbers**:  
  

Esta opción es para mostrar o no el número de línea.

  
  

**6.- Show Fancy Line Numbers**:  
  

Aquí eliges si quieres mostrar el número de línea intercalando 2 colores, o de uno sólo para todas las líneas.

  
  

**Los puntos 7 y 8 sirven para elegir el color del número de línea**.

  
  
Bueno, ya casi estamos listos, pero todavía falta un paso muy importante.  
Para hacernos la vida más fácil, el creador del plugin todavía nos tiene reservada una sorpresa más, y es como implementar los **QuickTags**.  
  
**Nota:** Esto sólo funciona si tienes desactivado el editor visual, para desactivarlo es necesario ir a tu panel de administración de WordPress, al dar click en la ceja **"Usuarios"** te aparecerá la ceja **"Perfil"** y al dar click ahí, en la parte baja encontrarás la opción, si está activo, dá click en el recuadro **"Utilizar el editor visual para escribir"** y luego presiona el botón **"Actualizar Perfil"**.  
![](http://static.flickr.com/48/131096880_1d34e17d76_o.gif)  
  

*   Abrir el archivo quicktags.js, éste se encuentra en el directorio **_"wp-includes/js/"_** (_lo puedes hacer con cualquier editor de texto como el **Notepad**_).  
    
*   En la línea # 126 encontrarás lo siguiente:

  

**Código :**

```
edButtons[edButtons.length] = 
new edButton('ed_more'
,'more'
,'<!--more-->'
,''
,'t'
,-1
);
```

  
  

*   En seguida agrega el siguiente código:

  

**Código :**

```
//----- Start iG:Syntax Hiliter Plugin's Quick Tags -----
edButtons[edButtons.length] =
new edButton('ed_shAS'
,'ActionScript'
,'[as]'
,'[/as]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shASP'
,'ASP'
,'[asp]'
,'[/asp]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shC'
,'C'
,'[c]'
,'[/c]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shCPP'
,'C++'
,'[cpp]'
,'[/cpp]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shCSHARP'
,'C#'
,'[csharp]'
,'[/csharp]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shCSS'
,'CSS'
,'[css]'
,'[/css]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shDELPHI'
,'DELPHI'
,'[delphi]'
,'[/delphi]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shHTML'
,'HTML'
,'[html]'
,'[/html]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shJAVA'
,'JAVA'
,'[java]'
,'[/java]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shJS'
,'JavaScript'
,'[js]'
,'[/js]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shMySQL'
,'MySQL'
,'[mysql]'
,'[/mysql]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shPERL'
,'PERL'
,'[perl]'
,'[/perl]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shPHP'
,'PHP'
,'[php]'
,'[/php]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shPYTHON'
,'PYTHON'
,'[python]'
,'[/python]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shRuby'
,'RUBY'
,'[ruby]'
,'[/ruby]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shSMARTY'
,'SMARTY'
,'[smarty]'
,'[/smarty]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shSQL'
,'SQL'
,'[sql]'
,'[/sql]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shVB'
,'Visual Basic'
,'[vb]'
,'[/vb]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shVBNET'
,'VB.NET'
,'[vbnet]'
,'[/vbnet]'
,''
);

edButtons[edButtons.length] =
new edButton('ed_shXML'
,'XML'
,'[xml]'
,'[/xml]'
,''
);
//----- End iG:Syntax Hiliter Plugin's Quick Tags -----
```

  

*   Guarda el archivo y súbelo de nuevo al sitio.

  
  
Eso es todo, ahora ya tienes 20 nuevos botones en tu editor con éstos nombres:  
ActionScript, ASP, C, C++, C#, CSS, DELPHI, HTML, JAVA, JavaScript, MySQL, PERL, PHP, PYTHON, RUBY, SMARTY, SQL, Visual Basic, VB.NET y XML que te generarán sus respectivas etiquetas.  
  
En mi caso sólo puse 9 como puedes ver en la imágen.  
![](http://static.flickr.com/45/130140060_30f7d6d479.jpg)  
  
También puedes aprovechar para incluir otros como < kbd > < /kbd > que no vienen por default, el código a agregar sería el siguiente:  

**Código :**

```
edButtons[edButtons.length] = 
new edButton('ed_kbd'
,'kbd'
,'<kbd>'
,'</kbd>'
,'kbd'
);
```

  
  
\[ [descargar](http://www.igeek.info/download.php?file=1) \] \[ [ir al sitio de su creador](http://blog.igeek.info/still-fresh/2006/02/25/code-for-fun/trackback/) \]  
  
Temas relacionados:  
[Agregando Quicktags para ayudar a hacer post semánticos.](http://www.la100rra.com.mx/qwilm/2006/07/14/56/)