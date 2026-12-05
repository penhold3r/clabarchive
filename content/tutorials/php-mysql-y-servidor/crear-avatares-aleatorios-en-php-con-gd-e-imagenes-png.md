---
title: "Crear avatares aleatorios en PHP con GD e imágenes PNG"
author: Hernán
date: 2011-02-06
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 19087
originalUrl: https://www.cristalab.com/tutoriales/crear-avatares-aleatorios-en-php-con-gd-e-imagenes-png-c94890l/
---

Es muy común cuando uno tiene un sistema de usuarios, con avatares incluidos, poner una imagen de reemplazo cuando el usuario aún no ha creado su avatar.  
  
El problema es que cuando trabajamos con clientes, a veces queda más profesional que nuestra aplicación le cree un avatar a medida a cada usuario. De esta forma se puede identificar en la plataforma al usuario, aunque el mismo sea un vago que no ha subido nada. (Muy común en sistemas de empleados o círculos de intranets, dónde se requiere identificar roles fácilmente).  
  
Además de crearlo dinámico, es probable tengamos que:  

*   Hacerlo a varias medidas  
    
*   Incluirle texto ("No Image" o algo)  
    
*   Logo de la Web o Cliente

  
  
Para hacerlo usaremos: [PHP](https://www.cristalab.com/tags/php/), la librería [GD](https://www.cristalab.com/tags/gd/) y algo de ingenio.  
  

## Mezclando colores

  
Lo primero que debemos hacer, es crear una matriz de colores aleatorios, que seleccione por nosotros uno o más colores para armar el avatar.  
  
Para hacerlo, debemos saber que una imagen se compone de 3 valores básicos:  

**Código :**

```
R (Red) + G (Green) + B (Blue)
```

  
Para cada slot (R/G/B) tenemos dos espacios disponibles, que indican la saturación de dicho color en la imagen. El valor se expresa de 0 a 256 (Cantidad Máxima). Como tenemos dos slots, sería 16 x 16.  
  
But.. wait! Tenemos números del 0 al 9 nada más, como poner en dos lugares un 1616. Es por eso que se usa la escala hexagesimal, la cual cuenta así:  

**Código :**

```
0,1,2,3,4,5,6,7,8,9,A,B,C,D,E,F
```

  
Siendo, por ejemplo F, el valor 16.  
  
Si queremos hacer un verde saturado hacemos:  

**Código :**

```
00FF00
```

  
Sabiendo esto podemos armar una matriz de colores aleatoria así:  

**Código :**

```
//Los valores permitidos, nuestro esquema hexagesimal
$accepted_vals = array("0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F");
// Cuantos colores queremos diferentes en nuestra matriz de colores
$cant_colors = 2;
// La matriz de Resultado que tendrá nuestros colores aleatorios
$colors = array();
// Mezclamos los colores para las 6 posiciones de RGB
for($n=0;$n<$cant_colors;$n++){
   $q = count($accepted_vals) - 1;
   $r = $accepted_vals[rand(0,$q)].$accepted_vals[rand(0,$q)];
   $g = $accepted_vals[rand(0,$q)].$accepted_vals[rand(0,$q)];
   $b = $accepted_vals[rand(0,$q)].$accepted_vals[rand(0,$q)];    
   array_push($colors,$r.$g.$b);
}
```

  
Esto nos dará como resultado el array $colors, con 2 colores (O los que le digamos en la variable $cant\_colors). ¿Pero como creamos la imagen?  
  

## Creando el fondo de nuestro avatar

  
Comenzaremos por crear el fondo de colores diferentes para cada usuario. Para hacerlo nos valdremos de la librería GD.  
  
Primero debemos setear lo siguiente:  

**Código :**

```
//Ancho que tendrá nuestra imagen
$w = 100;
//Alto que tendrá nuestra imagen
$h = 100;
//Dónde alojaremos la imagen
$uploadDir = '';
// Que nombre le pondremos
$imageName = "testing.jpg";
//Path Final
$uploadFile = $uploadDir . $imageName;
// Creamos una imagen vacía
$img = imagecreatetruecolor($w, $h);
// La pintamos de blanco
imagefill($img, 0, 0, 0xFFFFFF);
```

  
Para crear la imagen de fondo, usaremos dos bucles, uno que recorra el alto de la imagen y otro el ancho. Y le pediremos que use en la línea 0 el color 1, en la línea 1 el color 2, en la línea 2 el color 1, y así. O sea, uno y uno.  
  
En realidad, iremos más lejos, le pediremos que haga ese recorrido, según cuantos colores máximo tengamos en el array de $colors.  
  
Para hacerlo usaremos la siguiente expresión:  

**Código :**

```
$alto % $cantidad_colors
```

  
Luego usaremos la librería GD para crear la imagen Pixel por Pixel:  

**Código :**

```
for($i = 0; $i < $h; $i++){
   for($j = 0; $j < $w; $j++){
      $hex = $colors[$i%count($colors)];
      $r = hexdec(substr($hex, 0, 2));
      $g = hexdec(substr($hex, 2, 2));
      $b = hexdec(substr($hex, 4, 2));
      $imgResult = imagecolorallocate($img, $r, $g, $b);
      imagesetpixel($img, $j, $i, $imgResult);      
   }
}
```

  
Esto nos dará como resultados algo como esto (3 imágenes diferentes):  
  

![](http://l4c.me/uploads/testing3-1296973998_full550.jpg) ![](http://l4c.me/uploads/testing2-1296973968_full550.jpg) ![](http://l4c.me/uploads/testing-1296973936_full550.jpg)

  
El resultado es bastante prólijo con 2 colores, sin embargo, podemos crear colores sólidos ($cant\_colors = 1), imágenes bastante coloridas ($cant\_colors = 4) o MUY coloridas ($cant\_colors = $h);  
  
Jugando con la parte de:  

**Código :**

```
$cant_colors = 2;
```

  
y  

**Código :**

```
$hex = $colors[$i%count($colors)];
```

  
Pueden crear resultados MUY variados:  
  

![](http://l4c.me/uploads/testing4-1296974183_full550.jpg)![](http://l4c.me/uploads/testing5-1296974219_full550.jpg)![](http://l4c.me/uploads/testing6-1296974252_full550.jpg)![](http://l4c.me/uploads/testing7-1296974294_full550.jpg)![](http://l4c.me/uploads/testing8-1296974342_full550.jpg)![](http://l4c.me/uploads/testing9-1296974392_full550.jpg)![](http://l4c.me/uploads/testing10-1296974429_full550.jpg)![](http://l4c.me/uploads/testing11-1296974472_full550.jpg)![](http://l4c.me/uploads/testing12-1296974646_full550.jpg)![](http://l4c.me/uploads/testing14-1296974795_full550.jpg)

  
Pero bien, ahora tenemos un control de los fondos, pero como le demos eso como avatar a un cliente y nos joden. Realmente hacer algo pr0 a la mitad es una mierda.  
  

## El Avatar

  
Para terminar la imagen, vamos a crear en Photoshop (O lo que quieran) una imagen PNG-32, en mi caso hice esta:  
  

![](http://l4c.me/uploads/no-img-1296975213_full550.png)

  
El fondo negro es en realidad transparente, pero lo sube así L4C.me. So just imagine.  
  
La imagen le agregue bordes y sombras, recuerden que no sabremos que color quedará de fondo, por lo cual ese tipo de truquillos serán ideales.  
  
Ahora vamos a unir el fondo con la muestra:  

**Código :**

```
//Creamos la imagen del fondo como JPEG
imagejpeg($img, $uploadFile, 100);
// Seteamos las dos imágenes con las que trabajaremos
$avatar = imagecreatefromjpeg($uploadFile);
$no = imagecreatefrompng("no-img.png");
//Las unimos, ¿A que PHP no es genial?
imagecopyresampled($avatar,$no,0,0,0,0,imagesx($avatar),imagesy($avatar),imagesx($avatar),imagesy($avatar));
//Salvamos el resultado en JPEG
imagejpeg($avatar, "salida.jpg", 100);
//Liberamos memoria
imagedestroy($avatar);
imagedestroy($no);
```

  
Y así de sencillo, hemos unido las dos partes.  
  
Aquí algunos resultados:  
  

![](http://l4c.me/uploads/salida-1296975484_full550.jpg)![](http://l4c.me/uploads/salida2-1296975516_full550.jpg)![](http://l4c.me/uploads/salida3-1296975546_full550.jpg)![](http://l4c.me/uploads/salida4-1296975587_full550.jpg)![](http://l4c.me/uploads/salida6-1296975699_full550.jpg)![](http://l4c.me/uploads/salida7-1296975852_full550.jpg)![](http://l4c.me/uploads/salida8-1296975923_full550.jpg)![](http://l4c.me/uploads/salida9-1296976005_full550.jpg)![](http://l4c.me/uploads/salida10-1296976121_full550.jpg)![](http://l4c.me/uploads/salida11-1296976306_full550.jpg)![](http://l4c.me/uploads/salida14-1296976431_full550.jpg)![](http://l4c.me/uploads/salida12-1296976372_full550.jpg)

  
Obviamente esos resultados tienen anotado diferentes cantidades de colores y formula para la creación de diferentes patrones (Solo los primeros 3 son la formula anotada arriba, con dos colores).  
  

## Código PHP Final

  

**Código :**

```
//Los valores permitidos, nuestro esquema hexagesimal 
$accepted_vals = array("0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F"); 
// Cuantos colores queremos diferentes en nuestra matriz de colores 
$cant_colors = 2; 
// La matriz de Resultado que tendrá nuestros colores aleatorios 
$colors = array(); 
// Mezclamos los colores para las 6 posiciones de RGB 
for($n=0;$n<$cant_colors;$n++){ 
   $q = count($accepted_vals) - 1; 
   $r = $accepted_vals[rand(0,$q)].$accepted_vals[rand(0,$q)]; 
   $g = $accepted_vals[rand(0,$q)].$accepted_vals[rand(0,$q)]; 
   $b = $accepted_vals[rand(0,$q)].$accepted_vals[rand(0,$q)];     
   array_push($colors,$r.$g.$b); 
}
for($i = 0; $i < $h; $i++){ 
   for($j = 0; $j < $w; $j++){ 
      $hex = $colors[$i%count($colors)]; 
      $r = hexdec(substr($hex, 0, 2)); 
      $g = hexdec(substr($hex, 2, 2)); 
      $b = hexdec(substr($hex, 4, 2)); 
      $imgResult = imagecolorallocate($img, $r, $g, $b); 
      imagesetpixel($img, $j, $i, $imgResult);       
   } 
}
//Creamos la imagen del fondo como JPEG 
imagejpeg($img, $uploadFile, 100); 
// Seteamos las dos imágenes con las que trabajaremos 
$avatar = imagecreatefromjpeg($uploadFile); 
$no = imagecreatefrompng("no-img.png"); 
//Las unimos, ¿A que PHP no es genial? 
imagecopyresampled($avatar,$no,0,0,0,0,imagesx($avatar),imagesy($avatar),imagesx($avatar),imagesy($avatar)); 
//Salvamos el resultado en JPEG 
imagejpeg($avatar, "salida.jpg", 100); 
//Liberamos memoria 
imagedestroy($avatar); 
imagedestroy($no);
```

  
  
Espero les sirva.