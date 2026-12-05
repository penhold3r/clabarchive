---
title: "Solución a onHTTPError, Error 403 o 406 de FileReference"
author: unknown
date: 2006-08-27
category: flash-basico
categoryName: "Flash Básico"
views: 62738
originalUrl: https://www.cristalab.com/tutoriales/solucion-a-onhttperror-error-403-o-406-de-filereference-c27818l/
---

Hace tiempo tuve un problema con un manejador de contenidos desde el cual se podía subir archivos hecho en Flash 8. En local funcionaba muy bien, pero al montarlo en un servidor los archivos al parecer no subían, así que me di cuenta que el problema iba más allá de lo evidente y decidí buscar y buscar hasta que encontré la forma de corregirlo.  
  
Lo que hay que hacer para poder subir archivos desde Flash sin inconvenientes es agregar un par de líneas al archivo .htaccess o htaccess simplemente, depende del servidor. Ese es un archivo que debe estar en la carpeta principal de nuestra web. Si no existe, hay que crearlo. Luego, ponerle este codigo:  

**Código :**

```
SecFilterEngine Off
SecFilterScanPOST Off
```

  
Espero le sirva a alguien ![^^](/foros/images/smiles/icon_miau.gif)