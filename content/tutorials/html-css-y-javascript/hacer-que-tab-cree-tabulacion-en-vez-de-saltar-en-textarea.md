---
title: "Hacer que Tab cree tabulación en vez de saltar en TextArea"
author: unknown
date: 2010-08-20
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 15248
originalUrl: https://www.cristalab.com/tutoriales/hacer-que-tab-cree-tabulacion-en-vez-de-saltar-en-textarea-c90344l/
---

Todos los seres [vivos](http://foros.cristalab.com/cual-es-el-peor-componente-de-interfaz-en-usabilidad-t90284/) (Más aun los que [vivimos en la web](http://foros.cristalab.com/reporta-errores-que-encuentres-en-cristalab-aqui-t90285/#565200)), que han usado el componente Textarea seguro odia el comportamiento por defecto de la tecla TAB en ese componente, que en vez de agregar una tabulación lo que hace es pasar el foco al siguiente elemento.  
  
Pues con este [plugin](http://teddevito.com/demos/textarea.html) de [JQuery](https://www.cristalab.com/tags/jquery/) podemos implementar muy fácil lo que siempre hemos deseado:  
  

**Código :**

```
<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
   <head>
      <meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
      <title>Textarea Tab</title>
      <script src="http://code.jquery.com/jquery-latest.min.js"></script>
      <script src="http://teddevito.com/demos/js/jquery.textarea.js"></script>
   </head>
   <script type="text/javascript">
      $(document).ready(function() {
         $("textarea").tabby();
      });
   </script>
   <body>
      <label>Escribe:</label>
      <textarea></textarea>
   </body>
</html>
```

  
Y ya está. Los TextArea te insertarán un tab en vez de saltar al próximo elemento. Próximamente en todos los TextArea de Cristalab.