---
title: "Construyendo nuestra primera aplicación Android"
author: jacintogl82
date: 2013-08-05
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 44851
originalUrl: https://www.cristalab.com/tutoriales/construyendo-nuestra-primera-aplicacion-android-c111219l/
---

El objetivo de este tutorial es enseñar a crear una [aplicación _"Hola Mundo"_ para Android](https://www.cristalab.com/tags/android/).  
  
Antes de empezar a desarrollar nuestra primera aplicación Android hemos de tener instalado en nuestro equipo:

*   [Software Development Kit (SDK) de Android](https://developer.android.com/sdk/index.html).  
    
*   ADT Plugin para Eclipse IDE.  
    
*   La última versión de _“SDK tools and platforms”_, las descargaremos usando el SDK Manager.  
    

  
  
Si no vamos a utilizar ninguna edición especial de eclipse, podremos instalar las tres cosas a partir del fichero descargado _“adt-bundle-xxx”_, ya que contiene una edición de eclipse, la carpeta SDK y el SDK Manager para descargar las últimas herramientas de desarrollo.  

![](http://clabie.com/uploads/52027ce909865a0b04000002_m.png)

  
  

## Creando nuestro proyecto

  
El proyecto que vamos a crear es muy sencillo. Se trata de una aplicación en la que pondremos dos botones; al pulsar el primero de ellos aparecerá un texto “Hola Mundo” y cuando pulsemos el segundo botón se borrará dicho texto.  
  
Comenzamos iniciando el eclipse que nos hemos descargado de la página oficial de Android y nos aparecerá la siguiente pantalla.  
  

![](http://clabie.com/uploads/52027d2e09865a0b04000003_l.png)

  
  
En ella pulsaremos el botón _“New Android Application”_.  
  
En el siguiente cuadro de diálogo tendremos que completar algunos datos y, lo más importante para que funcione en nuestro dispositivo Android, **elegir el API de compilación de nuestro proyecto**.  

![](http://clabie.com/uploads/52027d6609865a0b04000004_m.png)

  
  
Una vez completados los datos pulsamos _Next_. En la siguiente pantalla indicaremos los datos de configuración del proyecto, y una vez indicados pulsaremos _Next_.  
  

![](http://clabie.com/uploads/52027d9109865a0b04000005_m.png)

  
  
Ahora nos pedirá la configuración de los iconos lanzamiento de la aplicación.  
  

![](http://clabie.com/uploads/52027dc209865a0b04000006_m.png)

  
  
Por último seleccionaremos el tipo de actividad que queremos crear, nosotros seleccionaremos _Blank Activity_ y pulsamos _Finish_.  
  

## Creando nuestra pantalla

  
Una vez creada la aplicación, nos pondremos a formar nuestra pantalla, arrastraremos de la carpeta _“Text Fields”_ un objeto _“Plain Text”_ y de _“Form Widgets”_ de la paleta, dos objetos del tipo _“Button”_, distribuidos de la forma que queramos y nos permita el layout elegido.  
  
Si nos fijamos un poco, veremos que en cada objeto que hemos insertado en nuestra pantalla aparece un triángulo warning, esto es porque el texto de nuestros objetos no es una variable, sino que está puesto tal cual en el campo _Text_.  

![](http://clabie.com/uploads/52027dfc09865a0b04000007_m.png)  

  
  
Para quitar esos warning crearemos en el fichero strings.xml de la carpeta values tres nuevas variables:  

![](http://clabie.com/uploads/52027e4709865a0b04000008_o.png)

  
  
Ahora cambiamos los parámetros en el fichero activity\_main.xml.  

Para el objeto Plain Text debemos asignar a la propiedad ‘Input Type’ el valor text.

  

![](http://clabie.com/uploads/52027e7909865a0b04000009_m.png)

  
  

## Dando funcionalidad a los botones

  
Una vez diseñada nuestra pantalla debemos dar funcionalidad a los botones que acabamos de crear, esto se hace del siguiente modo.  
  
Nos vamos a la clase _MainActivity_ creada por el asistente y creamos dos métodos, que son los que harán el trabajo de los botones.  

![](http://clabie.com/uploads/52027ebc09865a0b0400000a_m.png)

  
  
Una vez creada la clase con los métodos que utilizaremos para nuestro propósito debemos asignar funciones a los botones que hemos creado. Para ello, en el fichero activity\_main.xml, seleccionamos el botón _“Mostrar”_ y en la pestaña de propiedades verificamos que está activada la propiedad Clickable, una vez activada esta propiedad escribimos en la propiedad On Click el método _showText_. Y hacemos lo mismo con el botón _“Borrar”_ y la propiedad _dropText_.  
  
Ahora solo faltaría probar nuestra aplicación, ejecutando run configurations…, elegimos _Android Application_ y seleccionamos nuestro proyecto.  

La primera vez que ejecutemos el proyecto nos pedirá crear un entorno Android, solo tendremos que seguir los pasos e indicar las características de la máquina donde ejecutaremos la aplicación.

  

![](http://clabie.com/uploads/52027ef109865a0b0400000b_m.png)

  
  

![](http://clabie.com/uploads/52027f2b09865a0b0400000c_m.png)

  
  
Espero este tutorial os haya animado a hacer vuestras propias aplicaciones Android.