---
title: "Cambiar ruta por defecto de los proyectos en Flex Builder"
author: Otaku RzO
date: 2008-09-28
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 17312
originalUrl: https://www.cristalab.com/tutoriales/cambiar-ruta-por-defecto-de-los-proyectos-en-flex-builder-c61801l/
---

Usualmente trabajamos con muchos archivos y de todos los tipos, esto requiere que tengamos un orden para luego encontrarlos rápidamente y hasta se da el caso de tenerlos en otra unidad distinta de donde se instalo el sistema operativo, por ejemplo si tienes instalado Windows en la unidad C nuestros archivos siempre los manejaremos en la unidad D.  
  
Cuando creamos un nuevo proyecto en Flex Builder nuestro proyecto será guardado en una ubicación por defecto:  
  

![](https://www.cristalab.com/images/tips/flex/rutaDefecto/1.png)

  
  
Si no queremos tener los proyectos en esa ubicación y tenerlos en alguna carpeta de la unidad D sería:  
**D:\\otakurzo\\develop\\Flex\\MiNuevoProyecto**, tendríamos que escoger la ubicación de nuestro nuevo proyecto quitando la marca en "Use default location" y seleccionando la carpeta donde estará nuestro proyecto.  
  
Pero cada vez que creamos otro proyecto tendremos que seleccionar siempre una ubicación distinta y creando otra carpeta para el siguiente proyecto. En cambio, al usar la ubicación por defecto no tendremos que crear la carpeta de nuestro nuevo proyecto ya que al momento de escribir el nombre del proyecto se creará una carpeta con el mismo nombre.  
  

![](https://www.cristalab.com/images/tips/flex/rutaDefecto/2.png)

  
  
Entonces lo que necesitamos es cambiar la ubicación por defecto de nuestros proyectos para no tener que estar creando carpetas por cada proyecto que creamos.  

**Nota :**

Antes de empezar debemos exportar todos nuestros proyectos y al terminar de hacer los cambios los importaremos a su nueva ruta.

![](http://www.otakurzo.com/clab/img/0.png)

  
  
Para cambiar la ruta por defecto vamos a: **C:\\Archivos de programa\\Adobe\\Flex Builder 3\\configuration\\**, damos doble clic en el archivo _config.ini_ (previamente hacemos una copia de este archivo por si queremos revertir los cambios), y ubicamos 2 líneas:  

**Código :**

```
[email protected]/My Documents/Flex Builder 3
[email protected]/My Documents/Flex Builder 3/configuration
```

  
Las reemplazamos por nuestra ubicacion donde queremos tener nuestros proyectos, en mi caso sería en:  
D:\\otakurzo\\develop\\Flex .  

**Código :**

```
osgi.instance.area.default=D:/otakurzo/develop/Flex
osgi.configuration.area=D:/otakurzo/develop/Flex/configuration
```

  
Guardamos los cambios e iniciamos nuestro Flex Builder.  

**Nota :**

Si vemos el panel de proyectos notará que esta vacío, es aquí donde tendremos que importar nuestros proyectos previamente exportados.

  
  
Probamos creando un nuevo proyecto y tendremos una nueva ruta por defecto:  
  

![](https://www.cristalab.com/images/tips/flex/rutaDefecto/3.png)

  
  
Ahora si tendremos mejor ordenados nuestros proyectos y ya no necesitaremos crear carpetas por cada proyecto ![;)](/foros/images/smiles/icon_wink.gif) .