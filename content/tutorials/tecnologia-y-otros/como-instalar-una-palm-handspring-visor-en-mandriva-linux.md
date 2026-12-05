---
title: "Cómo instalar una Palm Handspring Visor en Mandriva Linux"
author: Drakedalfa
date: 2007-04-15
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 13767
originalUrl: https://www.cristalab.com/tutoriales/como-instalar-una-palm-handspring-visor-en-mandriva-linux-c37901l/
---

En este [webtip](https://www.cristalab.com/tips/) explicaré cómo configurar una [Handspring Visor](https://en.wikipedia.org/wiki/Handspring) en el sistema operativo [Mandriva Linux](https://www.cristalab.com/tips/tags/mandriva). Una Handspring Visor es como una [Palm](https://es.wikipedia.org/wiki/PDA) antigua. Es un Hardware bastante viejo pero aun es funcional ![^\_^](/foros/images/smiles/icon_miau.gif)  
  

### Paso 1:

  
Agregar el módulo visor a **/etc/modprobe.preload** así:  

**Código :**

```
visor
```

  

### Paso 2:

  
Agregar esta linea en **/etc/modprobe.conf**:  

**Código :**

```
options visor vendor=082d product=0100
```

  

### Paso 3:

Instalar [Jpilot](http://www.jpilot.org/):  

**Código :**

```
[dalfa@localhost ~]$ su
Contraseña:
[root@localhost dalfa]# urpmi jpilot
```

  
Listo en la configuración de Jpilot solo se apunta hacia el dispositivo **/dev/ttyUSB0** o **/dev/ttyUSB1** a menos que estos estén ocupados el Visor los usara sinó usara los 2 siguientes. Ademas de Jpilot hay otros programas para sincronizar estos aparatos ![:P](/foros/images/smiles/icon_razz.gif) cómo kpilot y aplicaciones en texto.  
  
Si tienes problemas y no sabes donde preguntar en [BlogDRAKE](http://blogdrake.net) hay soporte para Mandriva Linux.