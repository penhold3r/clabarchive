---
title: "Manejar AMFPHP facil con una clase en Actionscript"
author: unknown
date: 2005-12-03
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 49584
originalUrl: https://www.cristalab.com/tutoriales/manejar-amfphp-facil-con-una-clase-en-actionscript-c136l/
---

En esta oportunidad explicaré el uso de una clase de actionscript 2.0 hecha por [Dano](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=306), para facilitar la conexión y manipulación de un servicio con Flash Remoting, esto le servirá a programadores de todos los niveles de experiencia, si no sabes de lo que estoy hablando por favor lee esto primero antes de continuar:

*   [Tutorial de instalación de Flash Remoting y AMFPHP](https://www.cristalab.com/tutoriales/102/tutorial_de_instalacion_de_flash_remoting_y_amfphp)
*   [Tutorial de inducción e instalación de Flash Remoting y AMFPHP](https://www.cristalab.com/tutoriales/87/tutorial_de_induccion_e_instalacion_de_flash_remoting_y_amfphp)

Como dije previamente utilizaremos una clase, asi que trabajaremos un poco con Programación Orientada a Objetos, una vez más si no estas familiarizado con esto (al menos en un nivel básico) te recomiendo leer esto:

*   [Tutorial de programación orientada a objetos en ActionScript 2.0](https://www.cristalab.com/tutoriales/51/tutorial_de_programacion_orientada_a_objetos_en_actionscript_2.0)

### Explicación:

La utilización de esta clase es realmente sencilla, asi que veamos y analicemos un poco el código de dicha clase:  

```
import mx.remoting.Service;
import mx.rpc.RelayResponder;
import mx.rpc.FaultEvent;
import mx.rpc.ResultEvent;
class AMFPHP {
	private var capturaRespuesta:RelayResponder;
	private var Servicio:Service;
	private var Llamadas:Array;
	public var eventos:Object;
	function AMFPHP(slGateway:String, slServicio:String) {
		capturaRespuesta = new RelayResponder(this, "onRespuesta", "onError");
		Servicio = new Service(slGateway, null, slServicio, null, capturaRespuesta);
		Llamadas = new Array();
		eventos = new Object();
	}
	function onRespuesta(data) {
		var slFuncion:String;
		slFuncion = Llamadas[0].funcion;
		slFuncion = slFuncion.substr(0, 1).toUpperCase()+slFuncion.substr(1, slFuncion.length-1);
		eventos["on"+slFuncion].apply(eventos.Padre, [data.result]);
		Llamadas.shift();
		if (Llamadas.length>0) {
			procesa(Llamadas[0].funcion, Llamadas[0].parametros, true);
		}
	}
	function onError(fault):Void {
		trace("Error en el Metodo: "+Llamadas[0].funcion);
		trace(fault.fault.faultstring);
	}
	function procesa(funcion, parametros, Automatico) {
		if (Llamadas.length == 0 or Automatico) {
			Servicio[funcion].apply(this, parametros);
		}
		if (!Automatico) {
			var miObjeto = new Object();
			miObjeto.funcion = funcion;
			miObjeto.parametros = parametros;
			Llamadas.push(miObjeto);
		}
	}
}
```

Realmente lo que utilizaremos de dicha clase será el constructor de la clase ( function AMFPHP por si no leiste el tutorial Programación Orientado a Objetos en ActionScript 2.0) el método procesa (function procesa), asi que detallaré como usarlo solamente( no explicaré su código), y la propiedad eventos:

*   Constructor de la clase: solo tenemos dos parámetros, donde el primero será la url de nuestro gateway, el segundo será el nombre del servicio al que nos queremos conectar. Uso:  
    
    ```
    var miServicio:AMFPHP = new AMFPHP("http://localhost/remoting/gateway.php","servicio");
    ```
    
*   La propiedad eventos: solo le añadimos una propiedad y le asignamos el \_root(this). Uso:  
    
    ```
    miServicio.eventos.Padre = this;
    ```
    
*   Metodo procesa: tenemos tres parámetros, el primero será el metodo del _servicio_ al que queremos invocar, el segundo parámetro será un arreglo(array) con los valores de los parámetros que tiene el método involucrado, el tercero no lo utilizaremos solo es para asegurar el correcto funcionamiento del objeto, evitando posibles errores al invocar varios métodos a la vez. Uso:  
    
    ```
    miServicio.procesa("Metodo",["parametro1","parametro2","parametroN"]);
    ```
    

Ahora ya sabemos como conectarnos al servicio y como invocar sus métodos, nos falta como obtener la respuesta del método, siguiendo con los mismos identificadores de los códigos anteriores, solo necesitamos asignar una función a un identificador que estará conformado por: el identificador del objeto(en nuesto ejemplo _miServicio_) + un punto + eventos(propiedad del objeto AMFPHP)+ on + el nombre del método al que queremos escuchar, por ejemplo para _Metodo_ sería:

```
miServicio.eventos.onMetodo = function(data){
    trace(data);
}
```

Sencillo ¿no? , ahora y como sabremos los errores, el objeto por defecto ya tiene implementado el control de errores, asi que te lo mostrará en la ventana de salida si alguno ocurre, un error como este:

```
Error en el Metodo: Metodo2
 The method  {Metodo2} was not declared in the meta data for class {servicio}
```

Insisto muy fácil ¿no?, asi que nos olvidamos de las lineas de importar las clases de Flash Remoting y otros, pero si aún lo ves muy abstracto yo hice un pequeño ejemplo para explicar el uso de esta clase, el ejemplo se trata de listar los nombres de archivos de un directorio especificando su extensión por parámetro.

**Nota:** no explicaré código de AMFPHP ni de Actionscript, asumo que ya tienes conocimiento de esto, por lo que solo me limitaré a explicar solo el código que involucre el uso de la clase AMFPHP.

**Nota:** por conveniencia y no estes luchando con las rutas y demás, en el directorio que tengas el archivo de la clase (AMFPHP.as) guarda tu archivo .fla

Veamos los códigos:

Código del servicio, nombre de archivo: misArchivos.php

```
<?php
	 class misArchivos{
	 	   function misArchivos (){
		       $this->methodTable = array (
			   		"Lista" => array (
					   "description" => "lista los archivos de la extension dadade un directorio",
					   "access" => "remote",
					   "arguments" => array("extension")
					)
			   );
		   }
		   function Lista($extension){
		   	   chdir("../../");
		   	   return glob("*.$extension");
		   }
	 }
?>
```

  
Antes de ver el código de Actionscript, menciono los nombre de instancia de los objetos que tengo en el escenario:  
  

**Objeto**

**Nombre de Instancia**

TextInput

extText

Button

btnOk

ComboBox

cbLista

dynamic text

mensajeText

  

Ahora si veamos el código actionscript:

```
Servidor:AMFPHP = new AMFPHP("http://localhost/remoting5/gateway.php", "misArchivos");
Servidor.eventos.Padre = this;
Servidor.eventos.onLista = function(data) {
	var aux:Array = data;
	var miLista:Array = new Array();
	for (i=0; i<aux.length; i++) {
		miLista.push({label:aux[i], data:i});
	}
   lista.dataProvider = miLista;
   (aux.length)?mensajeText.htmlText="<b>Mensaje:</b> archivos listados.":mensajeText.htmlText="<b>Mensaje:</b> no hay archivos con esa extensión.";
};
//Solo letras
extText.restrict = "a-z";
// Maximo 5 caracteres
extText.maxChars = 5;
//escribimos en html el campo mensajeText
mensajeText.html = true;
var botonListener:Object = new Object();
botonListener.click = function() {
	mensajeText.htmlText = "<b>Mensaje:</b> procesando información.";
	Servidor.procesa("Lista", [extText.text]);
};
btnOk.addEventListener("click", botonListener);
var comboListener:Object = new Object();
comboListener.change = function(objeto:Object) {
	trace(objeto.target.selectedItem.label);
	trace(objeto.target.selectedItem.data);
};
lista.addEventListener("change", comboListener);
stop();
```

La primera linea creamos un objeto AMFPHP, con el identificador Servidor, segunda linea le añado una propiedad a la propiedad eventos (la propiedad Padre) y a esta le asigno el \_root(this porque el código esta en acciones de fotograma), luego implemento la función para obtener la respuesta de el único método de mi servicio que es _Lista_ (Servidor.eventos.onLista), por último en el evento click del boton invoco al método _Lista_ de mi servicio:

  

```
botonListener.click = function() {
	mensajeText.htmlText = "<b>Mensaje:</b> procesando información.";
	Servidor.procesa("Lista", [extText.text]);
};
```

Bueno esto es todo, una vez más agradecemos al amigo [Dano](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=306) por compartir sus conocimientos con nosotros.  
Para los que quieren tener el archivo de clase AMFPHP aqui les dejo un [link](http://www.danonino.org/lib/AMFPHP.as) ... Click derecho guardar como...

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/classamfphp/classamfphp.zip)