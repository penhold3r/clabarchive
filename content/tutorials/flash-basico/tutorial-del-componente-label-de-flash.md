---
title: "Tutorial del componente Label de Flash"
author: Elecash
date: 2004-07-22
category: flash-basico
categoryName: "Flash Básico"
views: 64219
originalUrl: https://www.cristalab.com/tutoriales/tutorial-del-componente-label-de-flash-c36l/
---

  
  
  
  

  

  
  
  
Este es otro de los componentes más fáciles. De hecho se puede explicar todo con sólo cuatro líneas de código, pon un componente Label en tu biblioteca y pega este código:  
  
  

```
//Atacheamos el componente
attachMovie("Label", "mi_etiqueta", 1);
//Propiedades
mi_etiqueta.text = "<a href='http://www.elecash.org/blog'><b>ElecAsh.org</b></a>";
mi_etiqueta.html = true;
mi_etiqueta.autoSize = "right";
```

Bueno, como podemos ver el código no tiene mucha complicación. Con _text_ añadimos el texto, con _html_ en true hacemos que nuestra etiqueta pueda interpretar código HTML, por último con el _autoSize_ estamos diciendo como se alineará al etiqueta.

Y ya está, si hubiese más lo pondría, pero es que no hay, jeje.

[Descargar Archivo](https://www.cristalab.com/files/ejemplos/comp/label/label.zip)