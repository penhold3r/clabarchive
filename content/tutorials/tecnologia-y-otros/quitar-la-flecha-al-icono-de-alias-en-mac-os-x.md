---
title: "Quitar la flecha al icono de alias en Mac OS X"
author: tribak
date: 2007-12-30
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 51437
originalUrl: https://www.cristalab.com/tutoriales/quitar-la-flecha-al-icono-de-alias-en-mac-os-x-c50500l/
---

Alias es en **Mac** lo que en Windows son los "Accesos directos". Si quieres quitarle el icono de la flecha, que tiene por defecto, sigue estos pasos:  
  
Abre el **Terminal** y teclea la siguiente línea:  

**Código :**

```
cd /System/Library/CoreServices/CoreTypes.bundle/Contents/Resources
```

  
Pulsa Enter-Retorno y teclea esta otra línea:  

**Código :**

```
sudo mv AliasBadgeIcon.icns AliasBadgeIcon_off.icns
```

  
Pulsa de nuevo Enter-Retorno. El sistema te pedirá la contraseña del administrador. Una vez introducida y validada, ya no aparecerán las flechas.  
  
Si quieres revertir la operación repite el proceso y en lugar de la línea anterior ejecuta esta otra:  

**Código :**

```
sudo mv AliasBadgeIcon_off.icns AliasBadgeIcon.icns
```