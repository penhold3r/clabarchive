---
title: "Tips para mejorar el funcionamiento de Firefox"
author: Zah
date: 2006-10-29
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 20949
originalUrl: https://www.cristalab.com/tutoriales/tips-para-mejorar-el-funcionamiento-de-firefox-c30203l/
---

Desde que actualicé a [Firefox 2.0](http://www.mozilla-europe.org/es/products/firefox/) he notado algunos comportamientos que no me han gustado demasiado. Prefería la forma de hacerlo de 1.5. Lo bueno es que he encontrado la solución a todos ellos, y yo sólo ![XD](/foros/images/smiles/icon_lol.gif).  

## Realizar búsquedas _"Voy a tener Suerte"_ de Google al escribir algo en la barra de direcciones

  
Lo que hace ahora Firefox 2 es una mezcla rara: Al escribir algo resulta "Voy a tener Suerte" cuando se escribe una palabra y muestra la página de resultados de Google cuando se escriben varias. Para dejarlo como en las versiones anteriores, (A mi juicio mejor. ya que para buscar en Google sin más, tenemos la [Barra de Google](https://www.google.com/tools/firefox/toolbar/FT2/intl/es/index.html)) escribimos **about:config** y buscamos la entrada **keyword.URL** Cambiamos el valor que está allí por este otro:  
  
**En español:**  

**Código :**

```
http://www.google.es/search?ie=UTF-8&oe=UTF-8&btnI=&q=
```

  
**En inglés:**  

**Código :**

```
http://www.google.com/search?ie=UTF-8&oe=UTF-8&btnI=&q=
```

  
No sé qué utilidad debe tener esto, pero si queremos mostrar la **página de resultados** de Yahoo!, el valor que había que poner sería:  

**Código :**

```
http://es.search.yahoo.com/search?ei=UTF-8&fr=sfp&p=
```

  
(sin el es. para los resultados en inglés)  

## Cambiar el motor de búsqueda por defecto

  
Esto sirve, más que nada, para el motor que se utilizará al seleccionar una palabra y usar la opción _Buscar en_ del menú contextual. De nuevo en about:config, buscamos la entrada **browser.search.defaultenginename** y la cambiamos por el nombre del buscador que queramos que sea el predefinido tal y como aparece en el cuadro de búsqueda. En mi caso será _Wikipedia (es-ES)_  

## Quitar los botones de cerrar pestaña

  
A lo mejor soy el único al que le molestan, pero con el tema [Noia 2](https://addons.mozilla.org/firefox/72/) los botones de cerrar en las pestañas se ven horribles (además un click central sobre la pestaña la cierra y los veo inútiles). Yo prefiero dejar un único botón la final de la barra de pestañas. A la espera de que lancen una versión compatible de [Tab Mix Plus](https://addons.mozilla.org/firefox/1122/) tendremos que hacer esto también desde about:config, en la entrada **browser.tabs.closeButtons**. Allí cambien el valor por 3 para poner el botón al final, 0 para que el botón se vea sólo en la pestaña seleccionada o cualquier otro para quitar los botones del todo.  

## Cambiar el comportamiento del motor de búsqueda Wikipedia

  
En las anteriores versiones de Firefox, al buscar algo en Wikipedia, si había un artículo que coincidía, te llevaba directamente allí, por ejemplo al escribir _Portada_, y si no existía te lleaba a la página de resultados de búsqueda. Sin embargo ahora muestra siempre la página de resultados.  
Para solucionar eso buscamos la carpeta en la que instalamos Firefox, **searchplugins** y el archivo **wikipedia-es.xml**. Una vez allí tendrán que borrar (o comentar) la octava línea, que dice:  

**Código :**

```
<Param name="fulltext" value="Buscar"/>
```

  
  
El código completo quedaría así:  

**Código :**

```
<SearchPlugin xmlns="http://www.mozilla.org/2006/browser/search/">
<ShortName>Wikipedia (es-ES)</ShortName>
<Description>Wikipedia, la enciclopedia libre</Description>
<InputEncoding>UTF-8</InputEncoding>
<Image width="16" height="16">data:image/x-icon;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAMAAAAoLQ9TAAAAwFBMVEX///9qboYnMDUCAgIGBgomJi4dISM6O0cSFho2NkJcbWsNDhFER1BCZXJ+em4uOj4WKSxRbndGWmBshohNaG5YZm8rVmI2VmJSc39rd3JuYlIoT1+Tlo1SVlJjfYJmho5ddXpygoKJnpuFkou1xL2Glo53lp+gqp6uuq7G0Mh+oqpuco5ujZMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABdXnQeMsizAAAAAXRSTlMAQObYZgAAAARnSUZnAAAACnxZ7VMAAACpSURBVHjaTY1ZEoIwEEQHOyQxiIIxAUVBEcHtDrn/rQwYl/6Y6n5Vr4acTzQeGgsRzQDmYoBHvgkPiEESTT2ej5vmAJGEVCpxE3DAIuKAckk6Ae/wZeLpKsvTjyMERxav9UYFh5kFmLRFmQaHbXdAZitrg7Mye45ZlVfVBA5Y10pI3eSbN6DjqT13l1r3TXhsTu0wtH1dFhTiztfu1t3zB32J0c/a/PZfXlz9DW8TcXoxAAAAAElFTkSuQmCC</Image>
<Url type="text/html" method="GET" template="http://es.wikipedia.org/w/wiki.phtml">
  <Param name="search" value="{searchTerms}"/>
  <!--<Param name="fulltext" value="Buscar"/>-->
  <Param name="sourceid" value="Mozilla-search"/>
</Url>
<SearchForm>http://es.wikipedia.org/</SearchForm>
</SearchPlugin>
```

  
Bueno, espero que les haya servido. Si quieren más tips sobre Firefox 2.0 pueden leer [este artículo de Bate-Man](http://ctrl-f5.vectorice.com/2006/10/28/firefox-2-utiles-trucos-y-atajos-de-teclado/)