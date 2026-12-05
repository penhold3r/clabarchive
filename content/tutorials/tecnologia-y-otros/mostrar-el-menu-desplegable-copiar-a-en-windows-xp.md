---
title: "Mostrar el menú desplegable \"Copiar a\" en Windows XP"
author: unknown
date: 2008-02-15
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 18378
originalUrl: https://www.cristalab.com/tutoriales/mostrar-el-menu-desplegable-copiar-a-en-windows-xp-c52549l/
---

Hace un tiempo [Zguillez](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=2703) escribió un [tip](https://www.cristalab.com/tips/) para [personalizar la entrada "Enviar a" en Windows XP](https://www.cristalab.com/tips/50668/personalizar-el-menu-desplegable-enviar-a-de-windows-xp), en esta ocasión editaremos el registro para mostrar un menú con funcionalidad parecida, pero sin necesidad de crear accesos directos de todas las carpetas que deseemos como destino.  
  
Primeramente abrimos el registro (_Inicio > Ejecutar > Regedit_) y nos vamos a la clave:  

*   **HKEY\_CLASSES\_ROOT\\AllFilesystemObjects\\shellex\\ContextMenuHandlers**.

  
Después damos click derecho en **ContextMenuHandlers** y seleccionamos _New > Key_.  
  

![](https://www.cristalab.com/images/tips/hack/copiar_a_xp/NewKey.png)

  
  
Nombra a la clave "Copy To" y presiona _Enter_.  
  
Por último, da doble click en el valor que apareció a la derecha y escribe:  
  

**{C2FBB630-2971-11D1-A18C-00C04FD75D13}**

  
  
Luego cierra el editor del registro.  
  

![](https://www.cristalab.com/images/tips/hack/copiar_a_xp/KeyValue.png)

  
  
Ahora cuando des click derecho en un archivo se mostrará el menú "Copiar a Carpeta...", al dar click en el se abrirá un dialogo para que elijas el destino del archivo a copiar.  
  

![](https://www.cristalab.com/images/tips/hack/copiar_a_xp/CopyMenu.png)