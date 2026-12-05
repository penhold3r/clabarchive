---
title: "Cómo acceder a particiones de Linux en Windows XP"
author: unknown
date: 2008-01-04
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 85626
originalUrl: https://www.cristalab.com/tutoriales/como-acceder-a-particiones-de-linux-en-windows-xp-c50659l/
---

Es muy común que estando en [Linux](https://www.cristalab.com/tips/tags/linux) necesitemos visualizar un archivo de la partición de Windows para eso [Soundwave](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=1320) ha escrito un [Tip](https://www.cristalab.com/tips/26881/montar-escribir-y-leer-particiones-ntfs-desde-ubuntu). Pero si utilizas más Windows entonces necesitarás hacer lo contrario.  
  
Para eso contamos con un programa llamado [Ext2 IFS](http://www.fs-driver.org/) que nos facilitará por completo el proceso.  
El proceso de instalación es bastante simple, lo único fuera de lo común es la parte donde nos dan a elegir si queremos activar la característica de archivos de gran tamaño, la cual deberás **activar** (esto es porque viejas versiones del kernel (menores al 2.3) no soportaban archivos mayores de 4 GB).  
  

![](https://www.cristalab.com/images/tips/hack/winLinux/Setup.gif)

  
  
Después de eso tendrás que seleccionar las letras que serán asignadas a las unidades **ext2**, te recomiendo no asignar ninguna letra a la partición **Swap** ya que de cualquier manera no podrás acceder a ella a menos que la reformatees.  
  
Una extensión del **Panel de Control** será instalada por si deseas cambiar esa letra posteriormente.  
  

![](https://www.cristalab.com/images/tips/hack/winLinux/Ext2CP.gif)

  
  
Ahora podemos accesar y escribir libremente en nuestra partición Ext2.  
  

![](https://www.cristalab.com/images/tips/hack/winLinux/Ext2Win.gif)