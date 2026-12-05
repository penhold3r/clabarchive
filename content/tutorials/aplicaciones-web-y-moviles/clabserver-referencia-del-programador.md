---
title: "ClabServer - Referencia del programador"
author: Freddie
date: 2005-06-25
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 52203
originalUrl: https://www.cristalab.com/tutoriales/clabserver-referencia-del-programador-c107l/
---

El servidor multiusuario ClabServer es un conjunto de clases de PHP y Actionscript que, apoyadas en Flash Remoting y AMFPHP, permiten crear, sin necesidad de tener un servidor dedicado, chats, juegos multiplayer o todo tipo de aplicaciones con la capacidad de interacción al mismo tiempo de varios usuarios conectados.

Si eres principiante, lee primero los siguientes tutoriales  
[Instalación del ClabServer](https://www.cristalab.com/tutoriales/104/tutorial_de_instalacion_de_clabserver_servidor_multiusuario)  
[Crear un chat en Flash](https://www.cristalab.com/tutoriales/105/como_crear_un_chat_en_flash)

Si eres programador y quieres empezar a programar por tu cuenta aplicaciones multiusuario, pero no tienes muchos conocimientos de base en Flash, lee los siguientes tutoriales:  
[Tutorial de Actionscript 2.0](https://www.cristalab.com/tutoriales/21/tutorial_de_actionscript_2.0_en_flash_mx_2004)  
[Programación orientada a objetos en Actionscript](https://www.cristalab.com/tutoriales/51/tutorial_de_programacion_orientada_a_objetos_en_actionscript_2.0)

## Clases del ClabServer

Tal como se ve en el tutorial de instalación; el ClabServer esta compuesto por 3 clases de Flash y 1 clase de PHP; de estas, solo dos nos interesan, “Servidor” y “Usuario”, que son las que usaremos al crear aplicaciones con el ClabServer

## Características del ClabServer

*   Aplicaciones multiusuario **sin** servidores dedicados
*   Software libre, de código abierto y gratuito (Liberado con licencia LGPL)
*   Usable en proyectos comerciales y de producción
*   Permite envío de texto (Para chats, por ejemplo)
*   Permite envío de **objetos** (Tipo de datos Object) (Para juegos multiplayer, por ejemplo)
*   Permite acceso restringido a usuarios registrados o acceso general a usuarios anónimos (Sin registro en la base de datos) **o ambos**.
*   Permite múltiples“salas de chat” o canales de transmisión multiusuario
*   Control de errores de conexión y desconexión de un usuario
*   Registro permanente de conversaciones y transacciones de objetos en todos los canales (Con MySQL)
*   API de programación sencillo y extensible

## Usuarios Registrados

El ClabServer incluye una base de datos especial de usuarios registrados que puede servir para crear login de usuarios a través de la clase “Usuario”.

También puede servir para crear “nicks restringidos” en los chats anónimos, ya que si un usuario intenta entrar como anónimo con un nick registrado en la base de datos, la clase Usuario devolverá el error especifico.

Para mas información, ver la clase “Usuario”

## Clase Usuario

_import ClabServer.Usuario;_

### Constructor

```
var user:Usuario = new Usuario();
```

### Descripción

La clase Usuario es la encargada de administrar el usuario individual conectado al ClabServer; esta alberga los métodos de login al servidor (Revisando que no hayan nicks repetidos), validación si es un usuario registrado o registro si es un usuario anónimo

Así mismo, tiene datos como el ID interno del usuario y el nick original con el que entro a la aplicación.

Crear una instancia de esta clase es un parámetro **obligatorio** al usar el ClabServer; sea que creemos una aplicación para usuarios anónimos o registrados.

### Métodos

**Usuario.login()**

_Uso_

```
user.login(nombreDeUsuario:String, contraseña:String, anónimo:Boolean);
```

_Descripción_

El método principal de la clase Usuario es usado para que el nick de un usuario quede registrado como "conectado" a una aplicación creada con el ClabServer; sirve tanto para usuarios registrados como para usuarios anónimos  
Es obligatorio en todas las aplicaciones que usen el ClabServer usar por lo menos una vez este método

_Parámetros_

_nombreDeUsuario:_ Una cadena de texto que indica el nick con el que el usuario entrara a la aplicación o el nombre de usuario en caso de ser un usuario registrado en la base de datos de usuarios del ClabServer.  
_contraseña_: Una cadena de texto que envía al servidor la contraseña de acceso en caso de que _nombreDeUsuario_ sea un usuario registrado en la base de datos. Solo se tiene en cuenta si el parámetro _anónimo_ es _false_.  
_anónimo_: Un valor booleano que si es verdadero, dará acceso anónimo al usuario y si es falso, validara nombre de usuario y contraseña en la base de datos de usuarios.

Ejemplo

```
import ClabServer.Usuario; 
var user = new Usuario();
var reg = new Usuario();
//Un usuario "luser" entrara como anónimo
user.login("luser", "", true);
//Un usuario "freddie" con contraseña "pass" entra como usuario registrado 
reg.login("freddie", "pass", false);
```

### Eventos

**Usuario.onLogin**

_Uso_

```
user.onLogin = function(respuesta:Number) {
	// código de manejo aquí
}
```

_Descripción_

Evento ejecutado después de invocar al método**login** de la clase **Usuario**, devuelve un parámetro que indica si hubo o no éxito en el proceso de login al sistema ClabServer.

Sirve de igual manera si el login es de un usuario anónimo o registrado.

_Parámetros_

_respuesta:_ Un numero que devuelve una lista de códigos de estado de acuerdo a si el login fue o no exitoso  
Posibles respuestas:

*   Usuario.EN\_USO (En caso de que el nick ya este siendo usado)
*   Usuario.REGISTRADO (En caso de entrar como anónimo y el nick este en la base de datos de usuarios registrados)
*   Usuario.PASSWORD (En caso de entrar como usuario registrado y el password no coincida)
*   Usuario.NO\_EXISTE (En caso de entrar como usuario registrado y el nick no este en la base de datos)
*   Usuario.OK (En caso de no haber problemas y haber entrado con éxito)

_Ejemplo_

```
usuario.onLogin = function(respuesta) {
	switch (respuesta) {
		case Usuario.EN_USO :
			aviso_txt.text = "El nick esta en uso";
			break; 
		case Usuario.REGISTRADO : 
			aviso_txt.text = "El nick esta registrado";
			break; 
		case Usuario.OK : 
			gotoAndStop(2);
			break;
		}
};
```

### Propiedades

**Usuario.ID**

_Uso_

```
user.ID:Number;
```

_Descripción_

Devuelve el numero identificador del usuario en la base de datos, solo si es un usuario registrado; en caso de ser usuario anónimo, devolverá -1.  
Solo puede usarse después de que el evento “onLogin” fue exitoso.

_Ejemplo_

```
var miPropioID:Number = user.ID;
```

**Usuario.nusuario**

_Uso_

```
user.nusuario:String;
```

_Descripción_

Devuelve el nick del usuario, sea registrado o anónimo  
Solo puede usarse después de que el evento “onLogin” fue exitoso.

_Ejemplo_

```
nick_txt.text = "Tu nick es : "+user.nusuario;
```

## Clase Servidor

_import ClabServer.Servidor;_

Constructor

```
var server = new Servidor(usuario:Usuario, numeroSala:Number);
```

### Descripción

La clase Servidor es la clase central del ClabServer; esta se encarga de enviar y recibir los mensajes multiusuario enviados a un canal del ClabServer. En su constructor pide por parámetro el usuario que va a entrar a la sala (Canal de transmisión) y el numero de sala.  
Es esta la clase que enviaría cada mensaje enviado a un chat y sus eventos recibirían uno por uno los mensajes enviados por nosotros u otras personas.

No es obligatorio crear una instancia de "Servidor" en una aplicación que use el ClabServer; pero si es ilógico no hacerlo, a menos que solo estés interesado en la parte del "login" de la clase Usuario.

### Métodos

**Servidor.enviar()**

_Uso_

```
server.enviar(mensaje:String);
```

_Descripción_

Envía un mensaje al canal o sala elegida en el constructor de la clase (_numeroSala_), este mensaje será recibido por todos los usuarios conectados a esta sala.

_Parámetros_

_mensaje:_ Cadena de texto (Tipo String) que se enviara como mensaje de conversación a la sala especificada en el constructor de la instancia de "Servidor" a la que invocamos al ejecutar el método Será recibido por todos los usuarios conectados a la sala.

_Ejemplo_

Imaginando que tenemos un campo llamado "mensaje\_txt" donde esta el mensaje de la conversación y un botón llamado "send\_btn" que al darle click enviara el mensaje al servidor.

```
send_btn.onRelease = function() {
	server.enviar(mensaje_txt.text);
}
```

**Servidor.enviarObj()**

_Uso_

```
server.enviarObj(objeto:Object);
```

_Descripción_

Envía una variable de tipo Object junto con todas sus propiedades al canal o sala elegida en el constructor de la instancia de "Servidor". Funciona igual que la función "enviar"

**Nota para desarrolladores avanzados**: Solo se envían las propiedades de un objeto; de modo que no puedes enviar funciones como propiedades del objeto a enviar mediante el método**enviarObj**

_Parámetros_

objeto: Una variable de tipo Object a la que puedes agregar propiedades de tipo Number o String; estas serán recibidas tal como fueron enviadas por todos los usuarios conectados a la sala.

_Ejemplo_

```
var alumno:Object = new Object();
alumno.edad = 20;
alumno.nombre = "Freddie®";
alumno.codigo = 1337;
enviarAl_btn.onRelease = function() {
	server.enviarObj(alumno);
}
```

### Eventos

**Servidor.onMensaje**

_Uso_

```
server.onMensaje = function (mensaje:Object) {
	//Su código aquí
}
```

_Descripción_

Evento que se ejecuta al recibir un nuevo mensaje de texto (Enviado con el método enviar de la clase Servidor) en la sala.  
Por parámetro llegan tanto el nick como el mensaje del usuario que lo envió.

_Parámetros_

_mensaje_: Un objeto con dos propiedades; _mensaje.Nick_ que nos devuelve el nick del usuario que envió el mensaje y _mensaje.Mensaje_, que tiene el mensaje enviado; ambos son de tipo String.

_Ejemplo_

Tomando por hecho que _chat\_txt_ es un campo de texto multilinea donde irán apareciendo los mensajes recibidos.

```
server.onMensaje = function(mensaje:Object) {
	chat_txt.text += "<"+mensaje.Nick+"> "+mensaje.Mensaje+"\n";
};
```

**Servidor.onLista**

_Uso_

```
server.onLista = function (usuarios:Array) {
	//Su código aquí
}
```

_Descripción_

Al conectarse al servidor, este evento devuelve una lista de los usuarios conectados actualmente. Un Array de objetos con el nick e ID de usuario en la base de datos en caso de ser usuarios registrados; si es un chat anónimo, devolverá el valor **\-1**, pero igual dará el nick.

_Parámetros_

_usuarios:_ Un array de objetos que contiene el nombre de usuario y el ID de usuario en la base de datos de los usuarios conectados al servidor actualmente; los usuarios anónimos conectados tendrán un ID de **\-1**.

_Ejemplo_

Tomando por hecho que _lista\_txt_ es un campo de texto multilinea con la lista de los usuarios.

```
server.onLista = function(usuarios:Array) {
	for(i in usuarios){
		//Añadimos a la lista el nick del usuario "i" conectado
		lista_txt.text += usuarios[i].Nick;
		//Por la ventana del output en Flash mostraremos en ID del usuario
		//Este será -1 si es un usuario anónimo
		trace(usuarios[i].ID);
	}
};
```

**Servidor.onEntrada**

_Uso_

```
server.onEntrada = function (nuevo:Object) {
	//Su código aquí
}
```

_Descripción_

Cada vez que un usuario se conecta al chat, este evento es ejecutado, por parámetro llegan ID y Nick del usuario recién llegado.

_Parámetros_

_nuevo_: Un objeto con dos propiedades, _ID_, que devuelve el ID en la base de datos del usuario recién llegado y _Nick_, que contiene el nick del usuario nuevo.

_Ejemplo_

Tomando por hecho que _chat\_txt_ es un campo de texto multilinea donde irán apareciendo los mensajes recibidos.

```
server.onEntrada = function(nuevo:Object) {
	chat_txt.text += nuevo.Nick+" ha entrando al chat. \n";
};
```

**Servidor.onSalida**

_Uso_

```
server.onSalida = function (sale:Object) {
	//Su código aquí
}
```

_Descripción_

Al desconectarse un usuario de una aplicación creada con el ClabServer, este evento es ejecutado; por parámetro recibe al igual que onEntrada, el ID y el nick del usuario recién salido.

_Parámetros_

_sale_: Un objeto con dos propiedades; _sale.Nick_ que nos devuelve el nick del usuario que acaba de salir y _sale.ID_, que tiene el código o ID en la base de datos, del usuario que recién sale, este valor será**\-1** si el usuario era un usuario anónimo

_Ejemplo_

Tomando por hecho que _chat\_txt_ es un campo de texto multilinea donde irán apareciendo los mensajes recibidos.

```
server.onSalida = function(sale:Object) {
	chat_txt.text += sale.Nick+" ha salido de la sala. \n";
};
```

**Servidor.onObjeto**

_Uso_

```
server.onObjeto = function (objeto:Object) {
	//Su código aquí
}
```

_Descripción_

Evento que se ejecuta al recibir un objeto enviando por el método _enviarObj_ de la clase Servidor.

_Parámetros_

_objeto_: Un objeto con las mismas propiedades del objeto que llega en el evento onMensaje (Mensaje y Nick); pero la propiedad _Mensaje_ es un objeto que llega con las propiedades que fueron enviadas usando el método _enviarObj_ de la clase Servidor.

_Ejemplo_

```
server.onObjeto = function(objeto:Object) {
	chat_txt.text += "Ha llegado un objeto \n";
	trace(objeto.Mensaje);
};
```

**Servidor.onLag**

_Uso_

```
server.onLag = function (lag:Number) {
	//Su código aquí
}
```

_Descripción_

Un evento que va actualizando el "lag" del servidor; que es el retardo entre el envió de un mensaje y la recepción del mismo.

_Parámetros_

_lag_: Un valor numero en milisegundos que determina la velocidad de respuesta del servidor, se actualiza cada vez que se ejecuta el evento "onLag".

**Nota**: Los valores de lag normales van desde 100 hasta 3000; números menores a 1000 implican una buena velocidad de conexión y mayores a 1000 una mala velocidad de conexión.

_Ejemplo_

Tomando por hecho que _lag\_txt_ es un campo de texto que ira actualizando el valor del retardo.

```
server.onLag = function(lag:Number) {
	lag_txt.text = lag;
};
```

**Servidor.onError**

_Uso_

```
server.onError = function () {
	//Su código aquí
}
```

_Descripción_

Cuando hay algún error en la conexión local del usuario conectado, como desconexión física de Internet o problemas en el servidor remoto; el ClabServer ejecuta este evento.

_Ejemplo_

```
server.onError = function() {
	getURL("salida.html");
	fscommand("quit");
};
```

### Propiedades

**Servidor.conectados**

_Uso_

```
server.conectados:Number;
```

_Descripción_

Devuelve la cantidad de usuarios conectados al momento de pedir el valor; se actualiza a la misma velocidad del lag en el evento _onLag_

_Ejemplo_

```
conectados_txt.text = "Hay "+server.conectados+" usuarios conectados";
```

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/clabserver/clabserver.zip)