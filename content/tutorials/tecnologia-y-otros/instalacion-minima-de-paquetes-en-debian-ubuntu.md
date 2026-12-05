---
title: "Instalación mínima de paquetes en Debian/Ubuntu"
author: elav
date: 2008-12-11
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 12162
originalUrl: https://www.cristalab.com/tutoriales/instalacion-minima-de-paquetes-en-debian-ubuntu-c65590l/
---

Hay paquetes en Gnome, KDE o entornos similares, que cuando lo instalamos en [Debian](https://www.cristalab.com/tags/debian/)/[Ubuntu](https://www.cristalab.com/tags/ubuntu/), arrastran consigo una enorme cantidad de dependencias y/o programas. No todos estrictamente necesarios. Una solución para eso es el siguiente comando:  
  

sudo **aptitude install -R** paquete\_a\_instalar

  
  
O logueados como root:  
  

**aptitude install -R** paquete\_a\_instalar

  
  
De esta manera, usando la opción **\-R**, instalamos sólo aquellos que realmente se necesitan.  
  
Espero les sirva.