---
title: "Instalar SLiM y configurar en Ubuntu"
author: elav
date: 2009-01-19
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 19695
originalUrl: https://www.cristalab.com/tutoriales/instalar-slim-y-configurar-en-ubuntu-c67265l/
---

[SLiM](http://slim.berlios.de/) es un gestor de sesión, del cual puedes ver más en [este post](http://elavdeveloper.wordpress.com/2009/01/16/gestores-de-sesiones-en-gnulinux/) y que es súper sencillo de configurar. Lo primero que tenemos que hacer es instalarlo:  
  

**Código :**

```
$sudo aptitude install slim
```

  
  
SLiM guarda los temas a usar en _/usr/share/slim/themes_ y el fichero de configuración en _/etc/slim.conf_ que es donde se hará todo el trabajo. En este caso lo único que haremos es modificar la imagen del fondo de SLiM para que sea algo diferente. Para ellos podemos coger uno de los temas y fijarnos que adentro tiene 3 ficheros:  
  

  
*   **background.jpg**: Aquí pueden poner la imagen que deseen con el mismo nombre claro.  
    
*   **panel.png**: Es donde está la caja del login y el password.  
    
*   **slim.theme**: Fichero de configuración del tema.  
    

  
  
Cómo es de imaginarse, solo tenemos que adaptar estos 3 ficheros a nuestro gusto y luego crear una carpeta dentro _/usr/share/slim/themes_ y poner nuestros ficheros.  
  
Ahora tenemos que decirla a SLiM donde buscar, por lo que editamos _/etc/slim.conf_. Buscamos la línea que dice:  
  

**Código :**

```
current_theme       default
```

  
  
y reemplazamos default por el nombre de nuestra carpeta…  
  
Listo!!!!