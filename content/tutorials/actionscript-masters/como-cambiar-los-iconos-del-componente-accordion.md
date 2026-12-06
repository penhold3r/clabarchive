---
title: "Cómo cambiar los iconos del componente Accordion"
author: rubencho176
date: 2006-08-06
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 86762
originalUrl: https://www.cristalab.com/tutoriales/como-cambiar-los-iconos-del-componente-accordion-c187l/
---

Éste tutorial que complementa el [Tutorial del componente Accordion de Flash](https://www.cristalab.com/tutoriales/30/tutorial-del-componente-accordion-de-flash) echo por Elecash, muy completo por cierto. Para el ejemplo de este tuto (Que pueden ver abajo funcionando) hice hacer una comparación subjetiva entre dos conocidos exploradores ayudado del Componente Accordion y los íconos me serán de gran ayuda.

Lo primero que se debe hacer es importar la imagen que quieres que quede como icono del Accordion en nuestra pelicula, luego la conviertes en clip de película y activas la opción que dice vinculación: Exportar para ActionScript, esto es en opciones avanzadas:

![](/images/tutos/accordion/identificador.png)

Por defecto el **identificador** es el mismo nombre que le pones al clip de película, este se puede cambiar si quieres, pero como nadie nunca se acuerda de los nombres de los clips es mejor dejarlo así.

Ahora vamos al Actionscript. Arrastra un componente "Accordion" al escenario y luego borralo, pero debe quedar en la Biblioteca de ese .FLA. Luego, en el primer keyframe de la película pondremos:

```
//Cargo dinámicamente el componente Accordion
attachMovie("Accordion", "miAcordeon", 1);

//El tamaño de mi MC
miAcordeon.setSize(290, 170);
```

Con esto pondremos dinamicamente un Accordion en nuestro escenario, pero el secreto para ponerle los iconos esta en estas dos líneas de código (**firefox\_icon** y **ie\_icon** es cómo llamé a los iconos que podremos en su **identificador**):

```
//Le ponemos las opciones del menú
miAcordeon.createChild("View", "opcion1", {label:"Firefox",icon:"firefox_icon"});
miAcordeon.createChild("View", "opcion2", {label:"Internet Explorer",icon:"ie_icon"});
```

Y luego el resto de la aplicación (mc\_firefox y mc\_ie son sólamente el contenido que pondré dentro de cada sección del Accordion, para más información, puede leer el [tutorial del componente Accordion](https://www.cristalab.com/tutoriales/30/tutorial-del-componente-accordion-de-flash))

```
//Por ultimo cargo los mc que quiero en mi Componente
miAcordeon.opcion1.createChild("mc_firefox", "firefox");
miAcordeon.opcion1.firefox.move(10, 10);

miAcordeon.opcion2.createChild("mc_ie", "ie");
miAcordeon.opcion2.ie.move(10, 10);
```

Y aqui está como quedó

  

[Descargar Archivo](/files/ejemplos/accordion/accordion.zip)