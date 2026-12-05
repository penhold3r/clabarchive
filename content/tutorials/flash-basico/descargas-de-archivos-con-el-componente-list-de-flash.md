---
title: "Descargas de archivos con el componente List de Flash"
author: unknown
date: 2008-07-18
category: flash-basico
categoryName: "Flash Básico"
views: 13299
originalUrl: https://www.cristalab.com/tutoriales/descargas-de-archivos-con-el-componente-list-de-flash-c58812l/
---

Este [tip](https://www.cristalab.com/tips/) mostrará cómo crear un SWF que permitirá descargar archivos que tengamos en un servidor a través del componente List, importando el paquete flash.net y la clase FileReference.  
  
Antes de empezar este tip se recomienda que leas el [tutorial](https://www.cristalab.com/tutoriales/) del Componente List acá: [http://www.cristalab.com/tutoriales/47/tutorial-del-componente-list-de-flash.html](https://www.cristalab.com/tutoriales/47/tutorial-del-componente-list-de-flash.html), una vez hecho esto seguimos.  
  
Empezamos creando una carpeta llamada en este caso "archivos", puede ser cualquier otro nombre mientras se vea reflejado en el código, en esta carpeta meteremos los archivos a descargar. Posteriormente creamos archivo de Flash de Action Script 2.0. Creamos una capa a la que llamaremos “List” y la otra capa la llamaremos “Acciones”. Ahora en la capa List insertamos el componente list y le damos como nombre de instancia list (valga la redundancia). A continuación en la capa Acciones insertamos en el fotograma el siguiente código:  

**Código :**

```
//Importamos la librería "flash.net" y la clase "FileReference"
import flash.net.FileReference;
//Añadimos Items al componente list
list.addItem({Archivo:"clabie.jpg"});
//Creamos un nuevo objeto (listener)
listener = new Object();
listener.change = function(evt_obj:Object) {
   //Creamos la variable "select_obj"
   var select_obj:Object = evt_obj.target.selectedItem.Archivo;
   //Al seleccionarse el item lo descarga de la carpeta "archivos"
   archivo.download("./archivos/"+select_obj);
};
list.addEventListener("change",listener);

//Agregamos la variable "archivo" a la que hicimos referencia anteriormente
var archivo:FileReference = new FileReference();
archivo.addListener(listener);
```

  
**Nota:** Podemos añadir cuantos ítems cómo queramos, mientras que éstos tengan su referencia en la carpeta archivos, es decir, si añadimos otro ítem llamado “sound.mp3” en la carpeta archivos debemos colocar el archivo “sound.mp3”  
  
Exportamos y así hemos creado un medio para descargar archivos, usando el componente List, el paquete flas.net y la clase FileReference. Ahora sólo queda subirlo a un servidor o a nuestro AppServ.  
  
Aqui puedes ver un [ejemplo](http://jcls.50webs.com/CLab/Tutoriales/download_list.html) y [descargarte los archivos](https://www.cristalab.com/images/tips/actionscript_3/listDownload/archivos.zip).