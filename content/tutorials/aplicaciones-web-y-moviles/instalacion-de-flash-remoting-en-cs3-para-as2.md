---
title: "Instalación de flash Remoting en CS3 para AS2"
author: wawi
date: 2009-02-22
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 16511
originalUrl: https://www.cristalab.com/tutoriales/instalacion-de-flash-remoting-en-cs3-para-as2-c69164l/
---

Cristalab ha desarrollado un proyecto llamado [ClabServer](https://www.cristalab.com/blog/clabserver-flash-multiusuario-sin-servidores-c8132l/), una aplicación multiusuario, que utiliza un componente llamado **RemotingConnector** para funcionar. El mismo había que instalarlo con un parche de adobe el cual socorría las versiones flash MX 2004 y flash 8. Pero en flash CS3 adobe no integra este componente, ni tampoco publica un parche.  
  
Investigando y preguntando, en un principio, pensé que la única solución era de usar flash 8 para desarrollar mi proyecto, ya que muchos afirmaban que esto era imposible. Finalmente encontré la solución y se las traigo aquí.  
  
Necesitas descargar los archivos de la instalación, presiona [aquí](https://www.cristalab.com/images/tips/flash/remoting/Archivos_de_configuracion.rar).  
  
  
**Ahora sigue los siguientes pasos:**  
  
_**Nota:** según el idioma de Windows dependerá el nombre de la carpeta dentro de Flash CS3, la cual será “es” si Windows es español o “en” si es ingles. Si es de otro lenguaje pues lo siento, utiliza el traductor de google. Recuerde que algunas de las carpetas que deberás abrir están ocultas, para verlas ve a Herramientas > Opciones de carpeta… > “pestaña” ver > Configuración avanzada > Archivos y carpetas ocultos > Mostrar todos los archivos y carpetas ocultos. Usuarios de Windows Vista no confundirse Application Data con AppData. Usuarios de Mac.. ´Am Sorry ![XD](/foros/images/smiles/icon_lol.gif) no tengo ni idea porque jamas toque una Mac_  
  
**1 ) Copia las carpetas Remoting y RPC al directorio:**  

**Español:** C:\\Documents and Settings\\TuUsuario\\Configuración local\\Datos de programa \\Adobe\\Flash CS3\\es\\Configuration\\Classes\\mx  
**Ingles:** C:\\Documents and Settings\\TuUsuario\\Local Settings\\Application Data\\Adobe\\Flash CS3\\es\\Configuration\\Classes\\mx

  
  
**2 ) Copia el archivo Remoting.Fla al directorio:**  

**Español:** C:\\Documents and Settings\\TuUsuario\\Configuración local\\Datos de programa \\Adobe\\Flash CS3\\es\\Configuration\\Libraries  
**Ingles:** C:\\Documents and Settings\\YOURUSERNAME\\Local Settings\\Application Data\\Adobe\\Flash CS3\\es\\Configuration\\Libraries

  
  
**3 ) Copia los archivos NetConnection Debugger.swf y Service Browser.swf al directorio:**  

**Español:** C:\\Documents and Settings\\TuUsuario\\Configuración local\\Datos de programa \\Adobe\\Flash CS3\\es\\Configuration\\WindowSWF  
**Ingles:** C:\\Documents and Settings\\YOURUSERNAME\\Local Settings\\Application Data\\Adobe\\Flash CS3\\es\\Configuration\\WindowSWF

  
  
**4 ) Copia la carpeta WindowsSWF al directorio:**  

**Español:** C:\\Archivos de programa\\Adobe\\Adobe Flash CS3\\es\\First Run\\WindowSWF  
**Ingles:** C:\\Program Files\\Adobe\\Adobe Flash CS3\\es\\First Run\\WindowSWF

  
  
**5 ) Copia la carpeta Libraries al directorio:**  

**Español:** C:\\Archivos de programa\\Adobe\\Adobe Flash CS3\\es\\First Run  
**Ingles:** C:\\Program Files\\Adobe\\Adobe Flash CS3\\es\\First Run

  
  
**6 ) Copia las carpetas Remoting y RPC carpetas al directorio:**  

**Español:** C:\\Archivos de programa\\Adobe\\Adobe Flash CS3\\es\\First Run\\Classes\\mx  
**Ingles:** C:\\Program Files\\Adobe\\Adobe Flash CS3\\es\\First Run\\Classes\\mx

  
  
**7 ) Copia el archivo RemotingConnector.swc al directorio:**  

**Español:** C:\\Program Files\\Adobe\\Adobe Flash CS3\\es\\Configuration\\Components\\Data  
**Ingles:** C:\\Archivos de programa\\Adobe\\Adobe Flash CS3\\es\\Configuration\\Components\\Data

  
  
**8 ) Copia los archivos DataRange.as, PageableList.as, y PageableData.as al directorio:**  

**Español:** C:\\Archivos de programa\\Adobe\\Adobe Flash CS3\\es\\First Run\\Classes\\mx\\data  
**Español:** C:\\Documents and Settings\\TuUsuario\\Configuración local\\Datos de programa \\Adobe\\Flash CS3\\es\\Configuration\\WindowSWF  
**Ingles:** C:\\Program Files\\Adobe\\Adobe Flash CS3\\es\\First Run\\Classes\\mx\\data  
**Ingles:** C:\\Documents and Settings\\YOURUSERNAME\\Local Settings\\Application Data\\Adobe\\Flash CS3\\es\\Configuration\\WindowSWF

  
  
  
Listo, ahora abre tu flash y comprueba que en los componentes se encuentra nuestro componente **RemotingConnector**, de no estar comprueba que hayas seguido bien los pasos.  
  

![](https://www.cristalab.com/images/tips/flash/remoting/remoting01.jpg)

  
  
  
Byee Saludos!