---
title: "Sistema de comentarios en Flash"
author: Mago.ozkuro
date: 2009-07-23
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 66945
originalUrl: https://www.cristalab.com/tutoriales/sistema-de-comentarios-en-flash-c76444l/
---

Después de buscar tanto el _Flashblog_ y darme cuenta que, en serio.... se murió ![:cry:](/foros/images/smiles/icon_cry.gif) , estuve buscando la manera de crear al menos un sistema de comentarios en flash, aquí les dejo como hacerlo espero que les sea de mucha ayuda.  
  
**NOTA** para poder completar exitosamente este [tip](https://www.cristalab.com/tips/), debes tener conocimientos básicos de bases de datos, [FlASH](https://www.cristalab.com/tips/tags/flash) y [PHP](https://www.cristalab.com/tips/tags/php).  
  
Bueno a comenzar, pueden bajar todo el archivo adjunto desde [aqui](http://www.fileden.com/files/2008/12/1/2207720/Sistema%20de%20comentarios%20CLAB%28Magoozkuro%29.rar).  
  
Lo primero que haremos es ir a nuestra base de datos y crear una DB nueva llamada "coms"  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash01.jpg)

  
  
Después nos vamos a la opción "SQL" donde copiaremos el contenido del TXT "tablas.txt" y daremos click en continuar.  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash02.jpg)

  
  
Bien, ahora crearemos un archivo llamado **recibircoms.php** o lo podemos modificar del que ya bajamos, este archivo debe tener el siguiente código, debes modificarlo con los datos de tu base de datos y tu hosting. La función de este archivo sera mostrar los comentarios ya guardados en la base de datos.  
  

**Código :**

```
<?php
$link = mysql_connect("localhost", "root", "password"); // AQUI LOS DATOS DE TU USUARIO y DB
mysql_select_db("coms");

$sql = "SELECT * FROM comentarios ORDER BY id_sql=10 DESC"; // Cantidad de comentarios, y orden DESCENDENTE
$res = mysql_query($sql);
$num = mysql_num_rows($res);
?>
<?php echo "&hi=" ?><?php
if($num>0){
while($rows = mysql_fetch_assoc($res)){
echo "<span class=\"title\"><font face=\"Arial, Helvetica, sans-serif\" size=\"-1\"><b>Comentario de: ".$rows['user_sql']."</b></font></span>";
echo "<br>";
echo "<span class=\"contenido\"><font face=\"Arial, Helvetica, sans-serif\" size=\"-2\">".$rows['coms_sql']."</font></span>";
echo "<br>";
echo "---------------------------------------------------------------";
echo "<br>";
};
} else{
echo "&hi=No hay Comentarios para este Articulo - ¡SE TÚ EL PRIMERO!";
}
?>
```

  
  
Ahora crearemos otro archivo llamado **enviarcoms.php** o modificamos el que ya tenemos. La función de este es recibir los comentarios que se han ingresado en los campos de texto de flash. Debe llevar el siguiente código.  
  

**Código :**

```
<?php

$link = mysql_connect("localhost", "root", ""); //Datos de tu hosting
mysql_select_db("coms"); //DB que creamos

$coms_php = $_POST['coms_flash'];
$user_php = $_POST['user_flash'];

$sql = "SELECT id_sql FROM comentarios";
$res = mysql_query($sql);
$num = mysql_num_rows($res);
$id = $num+1;

$sql2 = "INSERT INTO comentarios(id_sql, user_sql, coms_sql) VALUES ('$id', '$user_php', '$coms_php')";
$resp = mysql_query($sql2);
mysql_close($link);
?>
```

  
  
Ya tenemos todo el sistema listo, solo nos falta crear el **FLASH**, si lo se lo mas importante, pues aqui vamos!!!  
  
Para comenzar buscaremos la librería de componentes, y agregaremos...  
  

*   UN Text input (su nombre de instancia sera "coms\_ti")  
    
*   UN Text Area (su nombre de instancia sera "coms\_ta")  
    
*   UN Boton (su nombre de instancia sera "coms\_btn")  
    
*   UN IUscrollBar (Este lo modificaremos mas adelante)

  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash03.jpg)

  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash04.jpg)

  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash05.jpg)

  
  
El text Input sera para que el usuario escriba su nombre y el text Area sera para que el usuario escriba el comentario.  
  
También agregaremos un campo de texto dinámico el cual tendrá como nombre de instancia "coms\_txt"  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash06.jpg)

  
  
El scrollbar lo acercaremos al campo de texto dinámico, y en los parámetros cambiaremos en **"\_targetInstanceName"**pondremos el valor **"coms\_txt"**  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash07.jpg)

  
  
lo arreglaremos para que se mire bonito, yo no tengo tiempo asi que lo deje asi.  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash08.jpg)

  
  
Agregaremos una nueva capa donde ahí nos saldrá un fotograma clave vació por defecto, nosotros agregaremos otro en el segundo frame y lo dejaremos intacto, iremos otra vez al frame uno y agregaremos el siguiente código.  
  

**Código :**

```
stop();

var recibir_lv:LoadVars = new LoadVars();

recibir_lv.onLoad = function(event){
coms_txt.htmlText = this.hi;
}
recibir_lv.load("recibircoms.php");

var enviar_lv:LoadVars = new LoadVars();

coms_btn.onPress = function(event){
enviar_lv.user_flash = coms_ti.text;
enviar_lv.coms_flash = coms_ta.text;
enviar_lv.sendAndLoad("enviarcoms.php", enviar_lv, "POST");
enviar_lv.onLoad = function(event){
gotoAndPlay(2); // El segundo forograma vacio que acabamos de crear, esto sirve para actualizar los comentarios
}
}
```

  
  
Los frames se veran asi.  
  

![](https://www.cristalab.com/images/tips/flash/comentariosFlash/comentariosFlash09.jpg)

  
  
Ahora simplemente, presionamos F12 para publicar la pagina. Cerraremos la pagina que se abre.  
ahora subimos todo a nuestro hosting, donde creamos la base de datos y las tablas, Y lo probamos. Aqui abajo pongo el ejemplo.  
  
[Ejemplo del tip](http://tonyloops.vndv.com/excomments/coms.html)  
[Archivos del Tip](https://www.cristalab.com/images/tips/flash/comentariosFlash/ejemplo.rar)