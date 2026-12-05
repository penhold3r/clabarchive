---
title: "Cómo instalar fuentes en Linux"
author: elav
date: 2008-04-10
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 58354
originalUrl: https://www.cristalab.com/tutoriales/como-instalar-fuentes-en-linux-c54787l/
---

Este [tip](https://www.cristalab.com/tips/) lo hice basandome en Debian Etch, pero me parece que en cualquier distribución de [Linux](https://www.cristalab.com/tips/tags/linux) puede funcionar sin problemas.  
  
Primero que nada podemos bajar algunas fuentes gratuitas de [este sitio](http://www.portalplanetasedna.com.ar/fuentes1.htm), aquí están por orden alfabético y son muy buenas. Una vez que descarguemos las fuentes, las descomprimimos en una carpeta (podemos dejarlas dentro de las mismas carpetas ABC, DEF… etc). Esto lo podemos hacer con cualquier archivador o tecleando en consola:  
  

**Código :**

```
tar -c /carpeta del archivo/archivo.zip
```

  
  
Supongamos que tenemos la carpeta de fuentes en una carpeta en el escritorio llamada Descargas, entonces tecleamos:  
  

**Código :**

```
tar -c /home/usuario/Desktop/Descargas/archivo.zip
```

  
  
Una vez que ya están descomprimidas las carpetas con las fuentes adentro, las copiamos (mediante consola ya que **debes estar como root**) para /usr/share/fonts de la siguiente manera:  
  

**Código :**

```
cp -r /home/usuario/Desktop/Descargas/carpeta  /usr/share/fonts/
```

  
  
Terminado este paso vamos a agregar las fuentes a la caché y para ello tecleamos:  
  

**Código :**

```
fc-cache /usr/share/fonts/carpeta/
```

  
  
Y listo, debe funcionar!!!!  
  
**Nota:** _Yo me entretuve agrupando las fuentes en distintas carpetas y por nombres pero esto no es necesario._