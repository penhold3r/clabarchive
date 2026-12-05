---
title: "Convertir un texto en PHP a HTML tal como se envió por HTTP"
author: Zah
date: 2008-12-16
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 54722
originalUrl: https://www.cristalab.com/tutoriales/convertir-un-texto-en-php-a-html-tal-como-se-envio-por-http-c65829l/
---

Imaginen esta situación: tenemos que hacer que [PHP](https://www.cristalab.com/tips/tags/php) procese un texto plano normal y corriente, y hacer que tras pasar por el script, el texto aparezca en la pantalla del navegador justo como lo enviamos (o con alguna modificación, pero manteniéndose como texto plano). Parece algo obvio e inútil, pero tras pensarlo un poco no me parece ninguna de las dos.  
  
En la situación más sencilla, tendríamos un formulario con un área de texto y un botón para enviarlo a una página en la que se muestra el texto que enviamos, tal cual. Podríamos complicarlo haciendo que busque ciertas cadenas o realice alguna modificación al texto mediante [expresiones regulares](https://www.cristalab.com/tutoriales/221/capturar-datos-de-sitios-web-externos-con-php.html) , o usarlo, por ejemplo, para un sistema de comentarios cutre.  
  
Así pues, el formulario no sería más que:  

**Código :**

```
<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1" />
<title>Formulario</title>
</head>
<body>
<form action="resultado.php" method="post">
Texto: &nbsp;&nbsp;
<textarea name="texto" cols="40" rows="7"></textarea>
<input type="submit" name="click" value="enviar"/>
</form>
</body>
</html>
```

  
  
Y ahora veamos qué tendríamos en _resultado.php_. Lo primero que pensé es que bastaría con:  

**Código :**

```
<?php
echo $_POST('texto');
?>
```

  
  
Sin embargo, al comprobarlo escribiendo cualquier cosa, nos damos cuenta inmediatamente de que no respeta los saltos de línea, y muestra simplemente un texto continuo en un párrafo, aunque si miramos el código en el navegador, comprobamos que aparece _\\n_ en cada salto de línea. Para solucionar eso, hay que usar la función de PHP **nl2br**, que transforma los saltos de línea de la forma \\n a la forma que tienen en html, **</br>**.  
  
Si seguimos haciendo pruebas y/o pensamos un poco, veremos que si insertamos un código html válido, el navegador lo parseará, en vez de mostrarlo tal cual. Así, si ponemos un texto entre las etiquetas de negrita, _<b>texto</b>_ obtendremos **_texto_**, en lugar de la cadena literal que tenemos. Para impedir que el navegador interprete los tags html, podemos convertirlos en sus [entidades equivalentes](https://www.cristalab.com/tips/34839/entidades-html-charset-y-codificacion-de-texto.html), usando la función **htmlentities**. Noten que hay que aplicarla **antes** que la función _nl2br_, para que no escape también las etiquetas de salto de línea _</br>_.  
  
Si probamos esto en un servidor local normal, parece que ya está, sin embargo, es posible encontrarse con servidores que escapan por defecto todos los caracteres "peligrosos" (como las comillas) que les envían por POST. Así que, cuando creíamos que el texto ya se mostraba correctamente, al subirlo a un servidor, comprobamos que las comillas se muestran escapadas. Si enviáramos _Esto es el "texto"_, veríamos _Esto es el \\"texto\\"_. Para contrarrestarlo, hay que aplicar la función **stripcslashes**. De manera, que al final quedaría así:  
  

**Código :**

```
<?php
echo stripcslashes(nl2br(htmlentities($_POST('texto'))));
?>
```