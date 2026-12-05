---
title: "Crear plugin de búsqueda en Cristalab desde Firefox"
author: unknown
date: 2006-11-06
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 42617
originalUrl: https://www.cristalab.com/tutoriales/crear-plugin-de-busqueda-en-cristalab-desde-firefox-c30556l/
---

Ya hace algún tiempo tenía ganas de hacer esto, pero sólo pude esperar hasta tener montañas de trabajo represado para dedicarle los minutos que necesitaba.  
  
El asunto es simple: Agregar un nuevo motor de búsqueda a Firefox para consultar en Cristalab.  
  
El procedimiento que describiré es básicamente el mismo de [este otro sitio](http://mundogeek.net/archivos/2005/01/03/como-crear-un-plugin-de-busqueda-para-firefox-en-tu-sitio-web/), pero aplicado al buscador de Clab. Intentaré ser un poco más breve.  
  
Crear un plugin de búsqueda no requiere conocimientos bárbaros en ninguna materia, sólo algo de sentido común. Es básicamente lo mismo que crear un formulario en HTML, pero mucho más simple.  
  
Se deben saber un par de cosas con respecto al formulario original:  

El destino del formulario, o valor del parámetro **action**

El método usado para enviar los datos: GET o POST

El nombre del input usado como parámetro para buscar en el servidor

  
Para Clab basta simplemente con ver esos datos en el formulario de [buscar](https://www.cristalab.com/foros/search.php) que se encuentra en los foros. Abrimos el enlace anterior y tecleamos la siguiente secuencia _CTRL+U_  
  
Luego del procedimiento anterior tenemos que los datos son:  

action: _http://www.cristalab.com/foros/search.php_

método: _GET_

Input con la cadena de búsqueda: _search\_keywords_

  
Ahora simplemente llenamos la plantilla:  

**Código :**

```
<search
   name="ClabSearch"
   action="http://cristalab.com/foros/search.php"
   method="GET"
>
   <input name="search_keywords" user="">
</search>
```

  
En el parámetro _name_ escribimos el nombre que aparecerá en el listado de motores.  
  
El parámetro _user_, aunque es vacío, debe ser escrito, de lo contrario no funcionará  
  
Escrito lo anterior en nuestro editor de texto favorito, lo guardamos con un nombre cualquiera pero con la extensión _**.src**_.  
  
Para finalizar, lo mejor sería adjuntar una imagen que caracterice al motor, así que se usará el [logo de clab](https://www.cristalab.com/images/header/logo.png)  
  
Ambos archivos los guardamos en el mismo directorio preferiblemente, aunque no es obligatorio, sólo es por orden.  
  
Ya sólo faltaría crear un enlace HTML+JS para que Firefox instale el motor recién creado. Para ello escribimos la siguiente función en JS:  

**Código :**

```
<script language="javascript">
      function instalar( ){
      if ((typeof window.sidebar == "object") && (typeof window.sidebar.addSearchEngine == "function")){
          window.sidebar.addSearchEngine(
          "http://servidor/ruta/clabsearch.src",
          "http://servidor/ruta/clabsearch.png",
          "ClabSearch",
          "" );
      }
      else{
          alert("Tu navegador no está soportado");
      }
      }
      </script>
```

  
...ahora creamos una página sencilla con el enlace para instalarlo:  

**Código :**

```
<a href="javascript:instalar()">Instala el plugin de ClabSearch</a>
```

  
No es más, es así de simple, ya podemos listar el buscador como cualquier otro:  

![](http://proyectoexperimental.com/antesd/clab/listamotores.png)

  
[Instala el plugin aquí](http://proyectoexperimental.com/antesd/clab/instalar.html).  
  
[Descarga los archivos usados](http://proyectoexperimental.com/antesd/clab/clabsearch.zip).