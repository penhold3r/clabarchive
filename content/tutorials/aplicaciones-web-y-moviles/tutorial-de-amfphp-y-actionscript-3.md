---
title: "Tutorial de AMFPHP y Actionscript 3"
author: bubudrc
date: 2009-12-05
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 213923
originalUrl: https://www.cristalab.com/tutoriales/tutorial-de-amfphp-y-actionscript-3-c274l/
---

Muchas veces queremos conectar [Actionscript](https://www.cristalab.com/tags/actionscript/) con alguna base de datos o enviar mails, etc..., sin embargo [Flash](https://www.cristalab.com/tags/flash), [Flex](https://www.cristalab.com/tags/flex) y [AIR](https://www.cristalab.com/tags/air) por si mismo no traen un mecanismo que lo haga nativamente por lo que debemos usar algun lenjuage que nos permita hacer de back-end.

Si bien hoy en día hay muchas posibilidades ([Weborb](http://www.themidnightcoders.com/products.html), [Zend Framework](http://framework.zend.com), ...) usaremos la mas conocida y simple: [AMFPHP](http://www.amfphp.org), que como su nombre lo indica, nos comunicará con una clase [PHP](https://www.cristalab.com/tags/php/).

[AMFPHP](http://www.amfphp.org) es una implementación en [PHP](http://www.php.net), gratuita y de código abierto del [AMF](https://en.wikipedia.org/wiki/Action_Message_Format) (Action Message Format), el cual es un formato binario basado en SOAP. AMF permite la serialización binaria de objetos y tipos nativos de ActionScript 2 y ActionScript 3 para ser enviados a servicios del lado del servidor.

![](/images/tips/php/amf-as3/amf-as301.jpg)

## Instalación de AMFPHP

Debemos tener instalados en nuestras máquinas alguna de las tantas herramientas que permiten la manipulación de [Apache](https://es.wikipedia.org/wiki/Apache), [MySQL](https://es.wikipedia.org/wiki/MySQL) y [PHP](https://es.wikipedia.org/wiki/PHP). En mi caso uso [Appserv](http://www.appservnetwork.com/), pero hay varias como [Xampp o](http://www.apachefriends.org/es/xampp.html) [Wamp](http://www.wampserver.com). Elijan el que más les guste descarguénlo e [instálenlo](https://www.cristalab.com/tutoriales/instalar-appserv-apache-php-y-mysql-en-windows-c195l).

Luego baja los archivos [amfphp-1.9.beta.20080120.zip](http://sourceforge.net/projects/amfphp/files/amfphp/amfphp%201.9%20beta2/amfphp-1.9.beta.20080120.zip/download).

Luego de descomprimirlo, buscar y copiar la carpeta **amfphp** en nuestro diectorio **www** o **htdocs**, es decir, la que normalmente usamos como _localhost_.

![](/images/tips/php/amf-as3/amf-as302.jpg)

La estructura del directorio quedaría de la siguiente manera (en mi caso, la carpeta _amfphp_ la puse en la carpeta [raíz de mi blog en el servidor](http://www.mawape.com.ar/blog/amfphp/)):

*   amfphp (Directorio)
    *   browser (Directorio)
    *   core (Directorio)
    *   services (Directorio)
    *   gateway.php
    *   globals.php
    *   json.php
    *   phpinfo
    *   xmlrpc

Para instalar el dispositivo, debemos dirigirnos a nuestro navegador preferido (con esto digo cualquier menos IE) y en la barra de direciones colocar:**_http://localhost/amfphp/browser/_**. Esto nos mostrará una pantalla como la siguiente:

![](/images/tips/php/amf-as3/amf-as303.jpg)

En esta ventana de configuración deberás asegurarte que la dirección del _Gateway_ es correcta. Después de hacer click en el botón _Save_ te aparecerá la lista de servicios que tenemos instalados. Por default y como todavía no hemos creado ningún servicio nuevo, solamente aparecerá el servicio [_DiscoveryService_](http://www.mawape.com.ar/blog/amfphp/browser/) dentro de la carpeta _amfphp_.

[Pueden hacer la prueba ustedes mismos](http://www.mawape.com.ar/blog/amfphp/) ingresando en **http://localhost/amfphp/browser/** y ahi verán la imagen que esta arriba. Ahora ingresen un número dentro del campo _$numeroA_ e ingresa otro número dentro del campo _$numeroB_; luego hagan click en el botón **Call** y observen cómo en el área de resultados (_Results_) se muestra el resultado regresado por el método _restar_ de nuestra clase _operaciones_ que creamos recién. Luego pueden hacer lo mismo para el método _sumar_. Y un detalle, es que se fijen en lo que escribimos como comentarios, que ahora se observa por qué son tan útiles.

**Importante:** Dentro de nuestra clase podemos utilizar métodos privados, los cuales no podrán ser utilizados desde el navegador de servicios (_browser_) ni desde nuestras aplicaciones en [Flash](https://www.cristalab.com/tags/flash), [Flex](https://www.cristalab.com/tags/flex) o[AIR](https://www.cristalab.com/tags/air). Esto permite crear funciones que realicen operaciones importantes o que requieran mayor seguridad como lo muestra [Carla en su Post Original](http://www.codigometropoli.com/introduccion-a-amfphp/).

## Programación de nuestro ejemplo Flash y Actionscript 3

Ahora crearemos nuestro archivo Flash. Para eso creen un documento de Actionscript 3, del tamaño que deseen.

Dentro crean 2 botones (Buttons), estos serán los encargados de sumar y restar correspondientemente, por lo que a uno de ellos le pondremos _nombre de instancia_: **mas\_btn** y al otro **menos\_btn**. (Como verán mi imaginación para los nombres es muy reducida). Luego agregar 3 TextInput y les damos nombres de instancias: **numeroA**, **numeroB** y **resultado\_txt**.

Tendría que quedar algo parecido a esto:

![](/images/tips/php/amf-as3/amf-as305.jpg)

(Aunque supongo que a muchos les quedará mas lindo)

Agregamos una nueva capa y la nombramos _Actions_. Esta capa contendrá el código necesario para realizar la conexión y los cálculos, por lo que el Actionscript será:

```
/* 
Archivo realizado por: MAWAPE Sistemas 
Bajado de: www.mawape.com.ar/blog 
*/ 
 
/*Estas son las librerías necesarias para realizar la conexión*/ 
import flash.net.NetConnection; 
import flash.net.Responder; 
 
/*En la variable gateway escribimos la dirección en donde se encuentra nuesto archivo gatawey.php*/ 
var gateway:String = "http://localhost/amfphp/gateway.php"; 
/*La variable conexion del tipo NetConnection es la que permitirá la comunicación*/ 
var conexion:NetConnection = new NetConnection; 
/* Establecemos una conexión Ida/Vuelta entre el Flash y el servidor */ 
conexion.connect(gateway); 
/*Esta variable se encarga del os valores que son regresados por el servidor, 
ya se si es exitosa o no la conexión*/ 
var responder:Responder;
```

Tengan en cuenta los comentarios para futuras conexiones. Hasta ahora solo hemos puesto lo minimo para realizar la conexión.

A continuación agregamos lo siguiente, en donde declarando dos métodos que serán llamados dependiendo de botón en que se haga click ya sea el de mas o el de menos.

```
/*Creamos los listeneres que activarán los botones*/ 
mas_btn.addEventListener(MouseEvent.CLICK, suma); 
menos_btn.addEventListener(MouseEvent.CLICK, resta); 

function suma(evento:MouseEvent):void { 
    /*Creamos las variables que obtendrán los valores ingresados en los TextInput*/ 
    var numeroA:Number = Number(numeroA.text); 
    var numeroB:Number = Number(numeroB.text); 

    /* Le decimos a la variable responder que debe realizar en CASO DE ÉXITO (respuesta) 
y en CASO DE FRACASO (error)*/ 
    responder = new Responder(respuesta, error); 
    /*Invocamos, por medio del método call, al método sumar que se encuentra en la clase 
operaciones (operaciones.sumar). Si se fijan bien, al estar el archivo dentro de un 
directorio, debemos indicarle la dirección exacta. El segundo parámetro del método 
call es nuestro objeto de la clase Responder, este se encargará de manejar los valores ingresados. 
Por último, le pasamos como tercero y cuarto parámetro los dos números que deberá 
recibir la función sumar. */ 
    conexion.call("operaciones.sumar", responder, numeroA, numeroB); 
} 

function resta(evento:MouseEvent):void { 
    var numeroA:Number = Number(numeroA.text); 
    var numeroB:Number = Number(numeroB.text); 

    responder = new Responder(respuesta, error); 

    conexion.call("operaciones.restar", responder, numeroA, numeroB); 
} 
/*Esta función se ejecuta en caso de ÉXITO tras ejecutar el método call, pasándole como 
parámetro un objeto con el resultado regresado. Este resultado lo mostraremos dentro del TextInput 
resultado. */ 
function respuesta(resultado:Object):void { 

    resultado_txt.text = String(resultado); 
} 

/*Esta función se ejecuta en caso de FRACASO tras ejecutar el método call, pasándole como 
parámetro el objeto del eror, el mismo será mostrado en un trace.*/ 
function error(error:Object):void { 
    trace("Error: " + error.description); 
} 

/*Le indicamos que el TextInput con nombre de instancia resultado, será de solo lectura*/ 
resultado_txt.enabled = false;
```

Y este es el [ejemplo de la aplicación](http://www.mawape.com.ar/blog/wp-content/uploads/2009/10/Calcular_AMFPHP_WEB.swf).

            #### Content on this page requires a newer version of Adobe Flash Player.

[![Get Adobe Flash player](http://www.adobe.com/images/shared/download_buttons/get_flash_player.gif)](http://www.adobe.com/go/getflashplayer)

[Descargar Archivo](/images/tips/php/amf-as3/calcularamfphp.rar)