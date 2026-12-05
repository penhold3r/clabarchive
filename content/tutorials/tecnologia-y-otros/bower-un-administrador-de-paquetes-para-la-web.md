---
title: "Bower, un administrador de paquetes para la web"
author: unknown
date: 2014-02-01
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 24704
originalUrl: https://www.cristalab.com/tutoriales/bower-un-administrador-de-paquetes-para-la-web-c112570l/
---

Es incómodo cada vez que vas a crear un proyecto tener que ir a Git o a la página del proyecto, digamos jQuery y descargarlo. [Bower](http://bower.io/) es un proyecto que hace esto por nosotros! es un administrador de paquetes y [se ejecuta sobre Git](https://www.cristalab.com/tags/git/). Bower significa enramada y fue creado por los desarrolladores de Twitter (¿por eso el logo es otra ave con una hojita?)  
  

![](http://clabie.com/uploads/52efe6e2ea6484c86d000004_o.png)

  
  

## Qué necesitamos para usar Bower

  
Necesitamos tener instalado Node.js y Git!. Ahora mismo vamos a instalarlo:  

**Código :**

```
npm install -g bower
```

  
Con esto Bower se ha instalado globalmente. Ahora bien, para usarlo en uno de nuestros proyectos sólo tenemos que ir a nuestro proyecto y en la línea de comando decirle a Bower que instale el paquete deseado:  

**Código :**

```
bower install <package-name>
```

  
  
Un ejemplo más concreto sería  

**Código :**

```
bower install jquery
```

  
  
Eso nos descargaría la última versión de jQuery que actualmente es la #2.1.0, pero nosotros queríamos otra, así que especificamos lo siguiente:  

**Código :**

```
bower install jquery#1.11.0
```

  
  
Con eso nos traerá la versión indicada.  
  

## Cómo implementar Bower

  
Como cualquier librería:  

**Código :**

```
<script src="bower_components/jquery/jquery.js">
```

  
Así tendríamos todos las librerías y paquetes que deseáramos, ya sea jQuery, Angular, Bootstrap, Font-awesome, etc ...  
  
Hay unas notas adicionales para su uso en la página del proyecto: [bower.io](http://bower.io/), allí puedes leerlas, pero en sintaxis, lo que les dice es que necesitan tener [msysgit](http://msysgit.github.io/) instalado y clickear la opción Run Git from the Windows Command Prompt, como muestro en la siguiente imagen:  

![](http://clabie.com/uploads/52efe5a8ea6484c86d000003_o.png)

  
  
Con esto ya estamos listos para empezar a usar Bower!