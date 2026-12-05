---
title: "Subir archivos con PHP por FTP"
author: unknown
date: 2005-07-17
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 255372
originalUrl: https://www.cristalab.com/tutoriales/subir-archivos-con-php-por-ftp-c112l/
---

En está mi segunda colaboración a Cristalab, he querido hacer un pequeño tutorial sobre el manejo del FTP en PHP, en concreto sobre el proceso de subir archivos al servidor. Entremos en materia.

Creamos un archivo php común usando nuestro editor favorito. En él creamos un formulario como cualquier otro, con las siguientes opciones

```
<form name="enviador" method="post" action="recibe.php" enctype="multipart/form-data">
<input type="hidden" name="MAX_FILE_SIZE" value="1000">
Archivo: <input type="file" name="archivo">
<input type="submit">
```

Aquí hay que notar algunas cosas:

Primero, en el **enctype="multipart/form-data"**, le decimos que el contenido del formulario será cifrado por partes, esto es necesario para que el manejo de archivos sea más fácil para nuestro script, ya que sería muy díficil poder transmitir de golpe un archivo muy pesado por ejemplo.

Luego viene un campo de tipo hidden, esto último es opcional, pero lo recomiendo para limitar el tamaño del archivo a transmitir, la macro **MAX\_FILE\_SIZE** se encargará de esa gestión.

Veamos ahora la contraparte, el archivo recibe.php que es el que se encarga de hacer la conexión FTP mediante PHP.

Nota: Es MUY importante que leas los comentarios del codigo (En verde) para entender el tutorial

```
<?php
	// Primero creamos un ID de conexión a nuestro servidor
	$cid = ftp_connect("www.cg.edu.mx");
	// Luego creamos un login al mismo con nuestro usuario y contraseña
	$resultado = ftp_login($cid, "usuario","noteladigo");
	// Comprobamos que se creo el Id de conexión y se pudo hacer el login
	if ((!$cid) || (!$resultado)) {
		echo "Fallo en la conexión"; die;
	} else {
		echo "Conectado.";
	}
	// Cambiamos a modo pasivo, esto es importante porque, de esta manera le decimos al 
	//servidor que seremos nosotros quienes comenzaremos la transmisión de datos.
	ftp_pasv ($cid, true) ;
	echo "<br> Cambio a modo pasivo<br />";
	// Nos cambiamos al directorio, donde queremos subir los archivos, si se van a subir a la raíz
	// esta por demás decir que este paso no es necesario. En mi caso uso un directorio llamado boca
	ftp_chdir($cid, "boca");
	echo "Cambiado al directorio necesario";   
	// Tomamos el nombre del archivo a transmitir, pero en lugar de usar $_POST, usamos $_FILES que le indica a PHP
	// Que estamos transmitiendo un archivo, esto es en realidad un matriz, el segundo argumento de la matriz, indica
	// el nombre del archivo
	$local = $_FILES["archivo"]["name"];
	// Este es el nombre temporal del archivo mientras dura la transmisión
	$remoto = $_FILES["archivo"]["tmp_name"];
	// El tamaño del archivo
	$tama = $_FILES["archivo"]["size"];
	echo "<br />$local<br />";
	echo "$remoto<br />";
	echo "subiendo el archivo...<br />";
	// Juntamos la ruta del servidor con el nombre real del archivo
	$ruta = "/srv/www/htdocs/boca/" . $local;
	// Verificamos si no hemos excedido el tamaño del archivo
	if (!$tama<=$_POST["MAX_FILE_SIZE"]){
		echo "Excede el tamaño del archivo...<br />";
	} else {
		// Verificamos si ya se subio el archivo temporal
		if (is_uploaded_file($remoto)){
			// copiamos el archivo temporal, del directorio de temporales de nuestro servidor a la ruta que creamos
			copy($remoto, $ruta);		
		}
		// Sino se pudo subir el temporal
		else {
			echo "no se pudo subir el archivo " . $local;
		}
	}
	echo "Ruta: " . $ruta;
	//cerramos la conexión FTP
	ftp_close($cid);
?>
```