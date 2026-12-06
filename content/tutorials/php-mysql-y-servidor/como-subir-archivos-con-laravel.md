---
title: "Cómo subir archivos con Laravel"
author: juanvc123
date: 2014-04-17
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 24358
originalUrl: https://www.cristalab.com/tutoriales/como-subir-archivos-con-laravel-c113230l/
---

Una de las cosas que más admiro del [framework Laravel de PHP](https://www.cristalab.com/tags/laravel/) es su documentación que si bien está en inglés es muy sencillo de entender. Entre las cosas más comunes que allí encontramos además de subir datos, es subir archivos. En este caso veremos cómo subir archivos en PHP por medio de Laravel que a mi juicio es muy fácil.  
  
No voy a tocar el tema de vistas porque no es el propósito de este tutorial, sólo el de subir un archivo con Laravel.  
  
Primero creamos nuestro formulario con [plantilla Blade](https://www.cristalab.com/tutoriales/blade-el-sistema-de-plantillas-de-laravel-c111587l/):  
  

**Código :**

```
{{ Form::open(array(
     'url'=>'upload/', 
     'method' => 'post',
     'enctype'=>'multipart/form-data'
) )}}

{{ Form::file('archivo') }}
{{ Form::submit('subir') }}

{{ Form::close()}}
```

  
  
Ahora en nuestro archivo **routes.php** creamos la ruta '_upload_' la cual va dirigida nuestro formulario con el archivo que vamos a subir:  

**Código :**

```
Route::post('/upload', function(){
     if(Input::hasFile('archivo')) {
          Input::file('archivo')
               ->move('carpetarArchivos','NuevoNombre');
     }
     return Redirect::back(('/');
});
```

  
  
Como pueden ver es muy fácil, existen otras opciones pero para mí es la más fácil y adecuada.