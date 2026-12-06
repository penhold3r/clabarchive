---
title: "Crear datos con Faker, una librería PHP en Laravel"
author: juanvc123
date: 2014-05-31
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 25188
originalUrl: https://www.cristalab.com/tutoriales/crear-datos-con-faker-una-libreria-php-en-laravel-c113523l/
---

[Faker](https://github.com/fzaninotto/Faker) es una [librería de PHP que usa Laravel](https://www.cristalab.com/tags/laravel/) y genera datos como nombre, correo, palabras, **imágenes** para crear nuestros usuarios anónimos, los cuales usamos para testear nuestra aplicación.  
  
Aunque el método de crear usuarios sea una idea bastante anti-pro, de igual manera lo muestro en este tutorial para poder explicar cómo crear estos usuarios y subir imágenes al servidor como si fueran sus avatares.  
  
En ocasiones cuando estamos creando y probando la funcionalidad de una [aplicación web que contiene usuarios](https://www.cristalab.com/tutoriales/crear-un-modulo-de-usuarios-con-laravel-c111632l/), lo más probable es que quieras crear usuarios para poder ver cómo se acomodan los perfiles en un contenedor o en un perfil separado, lo lógico que hacemos es que nos ponemos a crear usuario por usuario en el formulario de registro que hemos creado y eso te hace depender de tu aplicación además ese no es el chiste.  
  

![](http://l4c.me/fullsize/iconos-usuarios-1401978950.jpg)

  
  
Con aplicaciones web que usan Laravel este proceso se acabó, ahora pones un código dentro un bucle (for) y crea usuarios por montones.  
  
Faker usa un método para obtener imágenes, fotos y poderlas usar.  
  
En la dirección de tu proyecto con Laravel _app/database/seeds_ tenemos los códigos que al ejecutar el comando php artisan db:seed crea, actualiza y elimina registros en la base de datos configurada.  
  
Dentro de la función run ponemos el siguiente código para crear usuarios:  

**Código :**

```
public function run()
   {
      //inicializamos Faker en modo Español
      $faker = Faker\Factory::create('es_ES');

      for($a = 0; $a < 2; $a++) {

         //Aquí obtenemos la imagen aleatoria 640x480
         $img = file_get_contents($faker->imageUrl('640', '480'));
         $username =  $faker->userName;
         $fileName = str_random(5).'-'.$username.'.jpg';         

         //creamos el user guardando el nombre de la imágen.
         $user = User::create(array(
            'first_name' => $faker->firstname,
            'last_name' => $faker->lastname,            
            'avatar' => $fileName,
         ));

         //Y la guardamos en el servidor.
         file_put_contents("public/images/avatares/$fileName", $img);
      }
   }
```

  
  
Al final cuando ejecuto en la consola _php artisan db:seed_ me crea los 2 usuarios y me guarda la imagen aleatoria.