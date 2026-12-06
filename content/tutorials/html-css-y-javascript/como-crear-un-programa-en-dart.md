---
title: "Cómo crear un programa en Dart"
author: juanda95
date: 2014-04-23
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 12908
originalUrl: https://www.cristalab.com/tutoriales/como-crear-un-programa-en-dart-c113273l/
---

Ya hemos aprendido [lo básico de Dart](https://www.cristalab.com/tutoriales/primeros-pasos-en-dart-c113128l/), sabemos [manejar clases, métodos](https://www.cristalab.com/tutoriales/clases-y-metodos-en-dart-c113173l/), y también sabemos los [tipos de datos](https://www.cristalab.com/tutoriales/tipos-de-datos-en-dart-c113152l/) que podemos utilizar. Pero nos falta lo más importante, [crear nuestro primer programa en Dart](https://www.cristalab.com/tags/dart/).  
  
Los programas en Dart se componen de un método principal llamado _main()_ donde vamos a poner allí todas nuestras instrucciones para iniciar nuestro programa. Este método es **obligatorio** tenerlo para que nuestro programa funcione.  
  

**Código :**

```
main() {
    print(“Metodo principal”);
}
```

  
  
Te pregunto ¿crees que ya funciona este programa con la estructura actual? Ok, la respuesta es no, porque no hemos importado ni la librería para funcionar del lado del servidor (_dart:io_), ni tampoco la librería para funcionar del lado del cliente y poder manipular el DOM (_dart:html_).  
  
En este tutorial vamos a trabajar siempre con la librería _dart:html_. Así que sólo debemos hacer una declaración de importación al inicio de nuestro código de la siguiente forma:  

**Código :**

```
import dart:html;
```

  
  
Con esto hemos importado todas las herramientas que permiten que Dart y nuestro navegador puedan comunicarse. Pero ¿funciona ahora sí este programa? La respuesta es: no o al menos no como deseamos, ya que no hemos importado nuestro código Dart a nuestra plantilla HTML y esto sólo estaría funcionando en la línea de comandos con la máquina virtual de Dart.  
  
Para hacer esto sólo debemos agregar dos líneas al final de nuestro archivo HTML.  

**Código :**

```
<script type=”application/dart” src=”codigoDart.dart”></script>
<script src=”packages/browser/dart.js”></script>
```

  
  
**¿Que significa cada una de estas líneas?**  
La primera línea identifica el fichero principal que implementará nuestra aplicación. En este caso nuestro fichero de Dart se llama codigoDart.dart (no soy muy bueno con los nombres de archivos). La segunda línea verifica que nuestro navegador tenga soporte nativo para Dart y arranca la máquina virtual o en el caso de que no tengamos soporte, carga la versión en Javascript.  
  
Por el momento nuestra aplicación nos muestra solamente “_Método principal_” (o lo que sea que hayamos escrito como parámetro en el método print) en la consola. En el próximo tutorial vamos a aprender a manipular el DOM con las herramientas que nos provee la librería dart:html.