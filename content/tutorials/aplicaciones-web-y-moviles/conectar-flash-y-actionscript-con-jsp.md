---
title: "Conectar Flash y Actionscript con JSP"
author: Moothras
date: 2005-05-30
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 75209
originalUrl: https://www.cristalab.com/tutoriales/conectar-flash-y-actionscript-con-jsp-c99l/
---

Esta es una pequeña muestra de cómo combinar Flash con JSP, no es un manual de JSP y se asume que por lo menos has programado en otro lenguaje de programación Web.

### ¿Qué es JSP?

Para aquellos que no saben que es JSP, su acrónimo significa Java Server Pages y es una tecnología creada por la Sun buscando mejorar las falencias presentadas en los Servlets.

JSP al igual que PHP y ASP permite mezclar HTML con contenido dinámico (en este caso JAVA).

### Requisitos

Para correr aplicaciones JSP es necesario un servidor de aplicaciones; yo uso Apache Tomcat, lo puedes conseguir [aquí](http://jakarta.apache.org), así como el JDK que es el kit de desarrollo de Java, que también lo puedes [conseguir aquí](http://java.sun.com/products/). (La configuración y demás se tratarán en otro tutorial; pero [este te puede servir](http://www.desarrolloweb.com/articulos/1613.php?manual=13)).

### Manos a la obra

Lo que vamos a hacer es crear un formulario que pida el nombre, apellido y la edad y un botón que al ser presionado va a capturar esos datos y ‘mandarselos’ al JSP; para ello haz un nuevo documento en flash y crea tres campos ‘Input Text’, uno para el nombre, con nombre _nombre_, otro para el apellido con nombre _apellido_ y otro para la edad con nombre _edad_, y al botón con nombre _enviar_ le vas a poner esta acción (En un FLA que llamaremos _enviar.fla_):

```
lv = new LoadVars();
lv.nombre = nombre.text;
lv.apellido = apellido.text;
lv.edad = edad.text;
lv.send("recibir.jsp", "_self", "POST");
```

Si no sabes que es eso de LoadVars por favor remítete a este [tutorial](https://www.cristalab.com/tutoriales/6/tutorial_de_loadvars_en_flash_mx_2004).

Ahora el JSP (Que llamaremos _recibir.jsp_)

```
<%
    String nom = request.getParameter("nombre"); 
    String ape = request.getParameter("apellido");
    String edad = request.getParameter("edad");
    out.println("Su nombre es: "+nom+"<br> su apellido: "+ape+"<br> y su edad es: "+edad); 
%>
```

En JSP existen tres objetos implícitos que son:

*   request: Para peticiones
*   response: Para respuestas.
*   out: Para salidas. ( en PHP es echo )

Por supuesto enviar.swf y recibir.jsp deben estar en el mismo directorio en el servidor para JSP y ¡Listo! (Recuerda, si no entendiste muy bien de que va LoadVars; leer este [tutorial de loadvars](https://www.cristalab.com/tutoriales/6/tutorial_de_loadvars_en_flash_mx_2004))

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/flashjsp/flashjsp.zip)