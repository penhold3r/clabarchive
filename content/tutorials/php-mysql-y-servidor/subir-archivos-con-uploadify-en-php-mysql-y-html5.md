---
title: "Subir archivos con Uploadify en PHP, MySQL y HTML5"
author: kakashi2000
date: 2012-12-10
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 119198
originalUrl: https://www.cristalab.com/tutoriales/subir-archivos-con-uploadify-en-php-mysql-y-html5-c108936l/
---

Hola amigos! Les traigo para ustedes esta aplicación **actualizada** y basada en el tutorial  
[Carga de archivos con Uploadify en PHP y MYSQL](https://www.cristalab.com/tutoriales/carga-de-archivos-con-uploadify-en-php-y-mysql-c105323l/). Ahora con nuevas funciones y más ordenado, [código limpio y mejorado con HTML5 y CSS3](https://www.cristalab.com/tags/html5/).  
  
Primeramente empiezo mencionado las características de esta aplicación.  

1.  [XAMPP Control Panel v3.1](https://www.cristalab.com/tags/xampp/)  
    
2.  Windows 8  
    

  
  
Sólo les comentaré de la mejoras y notas u observaciones. Al final les dejo el link de descarga de los archivos.  
  

Sólo descarguen el archivo, creen la BD con la tabla y listo!, no tienen que modificar nada y obviamente modifiquen el archivo **conector.inc.php** que está dentro de libs.

  

**Código :**

```
<?php
   
   $Server="localhost";
   $User="root";
   $Pass="pass";
   $DataBase="test";

?>
```

  
  
Si todo sale bien deberá quedar la nueva interfaz de la siguiente manera.  

![](http://clabie.com/uploads/50c62f5c80234d304b000002_l.jpg)

  
  
  
Les mostraré lo nuevo que se ha modificado a esta gran aplicación. Primero la tabla fue alterada con nuevos campos que nos ayudará a imprimir en lista una representación gráfica de lo que se ha subido.  

![](http://clabie.com/uploads/50c62faa80234d304b000003_l.jpg)

  
  
Lo he adoptado para **soportar diferentes tipos de archivos a subir**. Cuando sube el archivo verás el tipo de ícono que representa según el tipo archivo. Y lo más importante es que pueden eliminar del archivo tanto el registro de la tabla como el archivo mismo.  
  

![](http://clabie.com/uploads/50c62fdd80234d304b000004_l.jpg)

  
  
Ustedes pueden agregar más de un tipo de archivo mediante el archivo **nuevaimagen.js**  

**Código :**

```
$(document).ready(function() {
    $("#file_upload").fileUpload({
        'uploader': 'uploadify/uploader.swf',
        'cancelImg': 'uploadify/cancel.png',
        'script': 'libs/subirarchivo.php',

        'folder': 'uploads',
        'buttonText': 'examinar',
        'checkScript': 'uploadify/check.php',
        'fileDesc': 'Archivos',
        'auto':false,
        //Extensiones permitidas para carga de los archivos
        'fileExt': '*.jpg;*.jpeg;*.gif;*.png;*.xlsx;*.docx;*.html;*.txt;*.pdf;*.zip',
      
      //Puede ingresar mas de 1 archivo a la vez, false solo 1 archivo
        'multi': true,
        'displayData': 'percentage',
        onComplete: function (){
     verlistadoimagenes();
            $("#txtdes").val('');
        }

       });
   $('#txtdes').bind('change', function(){
   $('#file_upload').fileUploadSettings('scriptData','&des='+$(this).val());


    });

})
```

  
  
En este mismo código lo más importante y fabuloso es que puedes **activar o desactivar la carga múltiple de archivos o bien la carga individual de archivos**, sólo modificando el valor **"multi:true o false"**.  
  

**Código :**

```
//Puede ingresar mas de 1 archivo a la vez, false solo 1 archivo
        'multi': true,
        'displayData': 'percentage',
```

  
  
Con esto no tendrás ningún problema en entenderlo, espero les guste este nuevo cambio, intento mejorar la aplicación poniendo modo de vista, grid o list.  
  
Aquí les pongo la el link para que descarguen y lo disfruten. [Descargar](https://www.dropbox.com/s/mbtpzm5jwdpelia/uploadify.HTML5-v5.1.rar)