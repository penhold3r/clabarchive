---
title: "Cómo añadir una opción personalizada para buscar en Nautilus"
author: shakka
date: 2009-01-16
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 9297
originalUrl: https://www.cristalab.com/tutoriales/como-anadir-una-opcion-personalizada-para-buscar-en-nautilus-c67162l/
---

El hecho de averiguar como hacer para que, a la hora de dar _click_ derecho se mostrara un ítem con la opción de buscar en el directorio seleccionado desde [Nautilus](http://live.gnome.org/Nautilus), surge porque un usuario acostumbrado a usar Windows (antes de que le instalara [Debian](http://www.debian.org/index.es.html) en su máquina) lo hacia de esa forma y se siente mas cómodo buscando archivos así.  
  

![](https://www.cristalab.com/images/tips/linux/nautilus/nautilus01.png)

  
  

## Pues bueno, y como?

  
Para eso podemos poner nuestros scripts en el home del usuario($HOME/.gnome2/nautilus-scripts) o bien usar la extensión **Nautilus Actions**(se encuentra en el paquete nautilus-actions).  
  
Luego de eso, podemos agregar nuevas funcionalidades a este explorador desde Sistema | Preferencias | _Configuración de acciones de nautilus_. En la solapa _Elementos del menú y acción_ configuramos las propiedades básicas de la nueva función :  
  

![](https://www.cristalab.com/images/tips/linux/nautilus/nautilus02.png)

  
  

## Elemento del menú de Nautilus :

  

*   Etiqueta: Lo que aparecerá en el menú contextual.  
    
*   Consejo: Lo que aparecerá(tooltip) al posicionar el _mouse_ sobre el ítem.  
    
*   Icon: Ruta del icono a mostrar en el menú.

  
  

## Acción :

  

*   Ruta: El nombre de la aplicación(o script) a llamar para realizar el proceso requerido, Ejemplo :  
    
    **Código :**
    
    ```
    gnome-search-tool
    ```
    
      
    
*   Parámetros: Demas opciones necesarias para controlar el evento a nuestro gusto, Ejemplo :  
    
    **Código :**
    
    ```
    --path=%M
    ```
    

  
  
En este caso, en opciones avanzadas marque el _check box_ para que apareciera el ítem cuando accedo a directorios compartidos por Samba.  
  

![](https://www.cristalab.com/images/tips/linux/nautilus/nautilus03.png)

  
  
**Mas Información :** [http://www.gnomefiles.org](http://www.gnomefiles.org/app.php/Nautilus-actions)  
**Fuente :** [http://mbrenes.blogspot.com](https://mbrenes.blogspot.com/2008/05/aadir-item-al-menu-contextual-de.html)