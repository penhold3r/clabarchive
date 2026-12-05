---
title: "Precarga en Flash"
author: Freddie
date: 2004-01-13
category: flash-basico
categoryName: "Flash Básico"
views: 768255
originalUrl: https://www.cristalab.com/tutoriales/precarga-en-flash-c3l/
---

### Introducción

Este tutorial mostrara la forma de hacer por medio de _ActionScript_ una animación de precarga funcional, mostrando porcentaje de carga, barra de avance de carga y calculo de otros datos utiles como cantidad de bytes cargados y cantidad completa de bytes que componene la pelicula.

### Requerimientos

Conocimientos previos de programación  
Manejo basico de Flash MX o MX 2004  
Como nota adicional, este tutorial fue hecho con "[Macromedia Flash MX 2004 Professional](http://www.macromedia.com/software/flash/)" y en ese formato se incluyen los ejemplos y demas archivos.  
Por ultimo, seria bueno que subieras a tu hosting en internet (Si no tienes, hay muchos [lugares](https://www.google.com/search?hl=es&ie=UTF-8&oe=utf-8&q=hosting+gratuito&btnG=B&#195;&#186;squeda+en+Google&lr=) donde puedes abrirlo gratuitamente) el ejemplo para probarlo descargando realmente de la web

### Programando la precarga . . .

Actualmente existen muchos componentes que hacen automaticamente una animación de precarga de este estilo, pero que adicionalmente solo exigen como conocimiento previo saber arrastrar y soltar el componente en el escenario; sin embargo, cuando nosotros queremos tener el control de la animación de la precarga, o cuando queremos cambiar la tipica "barra de carga" por un reloj, un velocimentro o lo que nos imaginemos, vamos a querer el control de nuestro codigo.  
Por otro lado, el uso de un componente de precarga conlleva mas peso a la pelicula que si la optimizaramos nosotros mismos, ya que la idea es que la precarga sea lo primero que cargue y que lo haga rapido, podemos optimizar cuanto queramos nuestro propio codigo

##### Creando la animación

En este caso vamos a crear una animación de barra de precarga dentro de un movie clip que dure exactamente 100 frames, asi cada frame sera puesto en pantalla de acuerdo al porcentaje de carga, en nuestro caso nos ha quedado asi:

![Barra de precarga](/images/tutos/precargas/1.gif "Barra de precarga")

He creado entonces una animación dentro de un movie clip cuyo largo seran 100 frames; en mi caso es una barrita que se va llenando hasta llegar a 100, como el ejemplo tradicional  
La pongo dentro de un movie clip para dejar lo mas despejada la linea de tiempo principal, ademas, asi sera mas facil controlar sus cambios; para terminar le pongo a ese movie clip el nombre barra\_mc.

##### Porcentaje de carga y detalles

Es de presumir que tambien queremos presentarle al usuario el porcentaje de carga de nuestra pelicula, para esto, en la linea de tiempo principal creamos un campo de texto de tipo "_Dynamic Text_", con la fuente que ustedes elijan para presentar el porcentaje de carga.  
Es importante que sea "_Dynamic Text_" ya que ese tipo de campo de texto nos permite cambiar su contenido por medio de ActionScript, por otro lado se hace innecesario usar un "_Input Text_", ya que estos estan destinados a permitirle al usuario introducir datos; "_Static Text_" no permite la manipulación de su contenido por codigo.  
Ahora solo falta ponerle un nombre a nuestro Campo de Texto, lo llamaremos porcentaje\_txt, este nombre lo colocan en la barra de propiedades seleccionando el campo de texto, en un area que dice _<Instance Name>_.

Nota: Mucha gente, en tiempos de Flash MX 2004, aun usa la propiedad de los campos de texto "var", la cual esta oficialmente desechada porque no ofrece la versatilidad que ofrece el nombre de instancia.  
Para el caso de estos tutoriales, siempre se usara el nombre de instancia sobre cualquier opción "desechada oficialmente por Macromedia"

En estos momentos, la apariencia de la pelicula sera esta:

![Vista previa del precargador](/images/tutos/precargas/2.gif "Vista previa del precargador")

##### ActionScript de precarga

Por ultimo, lo mas importante sera el ActionScript que realize la precarga de la animación, este debe ir en un KeyFrame, recomiendo crear un nuevo layer vacio, nombrarle ActionScript y ahi colocar este codig, eso hara nuestras peliculas mas ordenadas y faciles de depurar y reutilizar en el futuro.

```
/* Declaro la función de precarga "cargando", esta función se ejecutara
   todo el tiempo hasta que haya cargado totalmente la pelicula */
function cargando() {
   // Declaración de variables
   var total, cargados, porcentaje;
   // A la variable "total" se le asigna el tamaño de la pelicula en bytes
   total = _root.getBytesTotal();
   // A la variable "cargados" se le asignan el total de bytes hasta el
   //momento descargados de la web
   cargados = _root.getBytesLoaded();
   //Por medio de una regla de tres obtiene el porcentaje cargado y redondea el valor con la función
   //"Math.floor"
   porcentaje = Math.floor((cargados*100)/total);
   //Asigna al campo de texto porcentaje_txt el porcentaje cargado
   porcentaje_txt.text = porcentaje + " %";
   //Mueve la barra de carga al frame correspondiente al porcentaje
   barra_mc.gotoAndStop(porcentaje);
   //Si la cantidad de bytes cargados es igual a la cantidad total de bytes
   if (cargados == total) {
      //Hacer que se deje de ejeuctar esta función
      clearInterval(hiloPrecarga);
      //Iniciar la pelicula
      play();
   }
}

// setInterval nos servira para que la función "cargando" se ejecute cada 1 milisegundo
// Asi, nuestra función revisara constantemente la cantidad de bytes descargados 
// y solo iniciara la pelicula hasta que la descarga termine
// la variable "hiloPrecarga" nos servira para saber que esta corriendo nuestra función
// y frenar su ejecución cada milisegundo por medio de "clearInterval"
var hiloPrecarga = setInterval(cargando, 1);

//Evita que inicie la pelicula
stop();
```

  

### Implementación

Ahora simplemente debemos copiar el Keyframe uno (Ambos layers) en las peliculas que hagamos; solo tenemos que insertarlos tal cual en el primer KeyFrame de cada pelicula y el precargador funcionara, tambien podriamos insertarlo, para mayor orden en una escena aparte que sea la primera. solamente recuerden conservar los nombres e instancias tanto del movielcip como del campo de texto

### Conclusión

Cuando queremos tener el control total sobre nuestras animaciones de precarga o simplemente queremos reusar este codigo para cosas mas avanzadas (como precargas de JPGs dinamicas por ejemplo) siempre es mejor programar nuestro propio codigo fuente, de manera que sea mas sencillo luego cambiar cosas como la animación de precarga o sus estilos.  
  
Freddie® Cristalab  
[\[email protected\]](/cdn-cgi/l/email-protection)  
[http://www.cristalab.com/](https://www.cristalab.com/)

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/precargas/precargas.zip)