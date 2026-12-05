---
title: "Ejecutar archivos externos en Flash CS3"
author: D-Virus
date: 2008-05-09
category: flash-basico
categoryName: "Flash Básico"
views: 73726
originalUrl: https://www.cristalab.com/tutoriales/ejecutar-archivos-externos-en-flash-cs3-c55915l/
---

¿Recuerdan la apertura de archivos externos con fscommand en flash 8?  
  
Bueno, pues con ella no se pueden abrir archivos en Flash CS3. Leyendo en varios foros de adobe di con [este post](http://www.northcode.com/blog.php/2007/08/14/FSCommand-EXEC-is-Broken-in-Flash-CS3), donde encontré la solución a este problema.  
  
Debemos descargar un archivo _.exe_ llamado _proxy_, que llamará al archivo _.bat_ que contiene la instrucción **start**, que carga nuestro documento.  
  
Descarga [aquí](http://www.northcode.com/free/proxy/proxy.exe) el archivo **proxy.exe**.  
  
Básicamente vamos a trabajar de la misma manera que se hacia en Flash 8:  
  
Primero creamos el _.bat_ con la información requerida. Abrimos el blog de notas y escribimos las siguiente instrucción:  
  

**Código :**

```
start nombre_del_ archivo.ext
```

  
  
Donde _ext_ es la extensión del archivo, por ejemplo _pdf_.  
  
Y lo guardamos con el mismo nombre del archivo seguido de la extensión .bat.  
  
El archivo nos debe quedar como:  

  
nombre\_del\_ archivo.bat

  
  
Creamos el fla con un botón para llamar el archivo externo, y le colocamos el nombre de instancia. Para este ejemplo le colocaré _botonpdf:_  
  
Ahora vamos al panel de código y creamos el evento:  
  
  

**Código :**

```
botonpdf.onRelease = function(){
          fscommand ("exec","nombre_del_ archivo.exe");
          }
```

  
  
Usando ActionScript 3, pueden hacer lo mismo, con la función flash.system.fscommand().  
  
Bien, ahora copiamos el archivo **proxy.exe** en la carpeta fscommand y lo renombramos. Debe quedar con el mismo nombre del archivo.bat y el documento,  
en este caso quedaría así: _nombre\_del\_ archivo.exe_.  
  
Por último, publicamos el archivo como proyector de windows (.exe).  
  
Los documentos deben estar así:  
  
![](https://www.cristalab.com/images/tips/flash/cs3exec/fscommand.png)  
  
Dentro de la carpeta fscommand copiamos el .exe, el .bat y el documento que queremos ejecutar:  
  
![](https://www.cristalab.com/images/tips/flash/cs3exec/proxy.png)  
  
Y listo. Ejecutamos el exe que genera flash y ya podemos abrir los documentos externos.