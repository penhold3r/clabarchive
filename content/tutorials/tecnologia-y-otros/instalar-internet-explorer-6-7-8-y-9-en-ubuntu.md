---
title: "Instalar Internet Explorer 6, 7, 8 y 9 en Ubuntu"
author: Kinduff
date: 2012-01-04
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 16845
originalUrl: https://www.cristalab.com/tutoriales/instalar-internet-explorer-6-7-8-y-9-en-ubuntu-c103059l/
---

Increíblemente [Microsoft](https://www.cristalab.com/tags/microsoft/) se dio a la tarea de **construir VHD's (acrónimo en inglés para Discos Duros Virtuales) con [Windows](https://www.cristalab.com/tags/windows/)** específicos con únicamente **instalados alguna versión de Internet Explorer** para nosotros los desarrolladores, totalmente gratis.  
  
No hay trampas pero sí **mucho que descargar**. Estamos hablando de versiones de Windows y si se las saben sabrán que IE9 por ejemplo no es compatible con Windows XP, etc. El peso total de cada una es de más de **10GB**.  

![](http://l4c.me/uploads/ie-logo-1325720657_full550.jpg)

  
El truco de este método, si no es que ya te diste cuenta, es de instalar 3 diferentes máquinas virtuales con 3 diferentes versiones de Windows y de IE.  
  
Gracias a **xdissent** y a **webupd8** tenemos un script para hacer todo de manera automática.  
  
Necesitarás instalar la [VM VirtualBox de Oracle](https://www.virtualbox.org/) y seguir lo siguientes pasos.  
  

## Dependencias

  
Para descargar el script directamente necesitaremos a nuestro buen amigo **curl** y el **unrar** para descomprimir los archivos descargados.  

**Código :**

```
sudo apt-get install curl unrar
```

  

## Descarga e instalación del script

  
Utilizaremos la siguiente línea para ejecutar el script sin necesidad de descargarlo.  

**Código :**

```
curl -s https://raw.github.com/xdissent/ievms/master/ievms.sh | bash
```

  
Si sólo necesitas una sola versión de IE puedes personalizar de la siguiente manera el script vía terminal  

**Código :**

```
curl -s https://raw.github.com/xdissent/ievms/master/ievms.sh | IEVMS_VERSIONS="9" bash
```

  
Donde **"9"** es la versión a tu elección.  
  
Una vez finalizada la descarga podrás utilizar las maquinas virtuales automáticamente en tu VM VirtualBox de Oracle.  
  

![](http://l4c.me/uploads/ie8-ie9-vm-1325720507_full550.png)

  
  
La instalación de estas está en **~/.ievms/vhd/**. La contraseña para todas las máquinas es la siguiente: **Password1**  
  
Puede que no sea la mejor solución pero es una alternativa por si estás desesperado por instalarte este explorador. Igualmente puedes descargarte una sola versión e instalarte tú mismo las versiones anteriores con hacks.