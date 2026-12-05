---
title: "Cómo lograr mayor velocidad de acceso a programas en Windows"
author: penHolder
date: 2007-06-27
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 22651
originalUrl: https://www.cristalab.com/tutoriales/como-lograr-mayor-velocidad-de-acceso-a-programas-en-windows-c41637l/
---

Este es otro [tip](https://www.cristalab.com/tips/) acerca del registro de Windows. Consiste en conseguir una mayor velocidad de acceso a los programas.  
  
Para empezar abrimos el editor de registro.  

*   _Inicio > ejecutar_ (**Win + R**), escribimos _**regedit**_

  
No desplazamos a la sigiente cadena o direccion:  

*   **HKEY\_LOCAL\_MACHINE/SYSTEM/CurrentControlSet/Control/Session Manager/Memory Management**

  
Una vez ahí buscamos en el panel derecho la entrada **DisablePagingExecutive**, hacemos doble click y cambiamos el valor de **0** a **1**. Luego aceptar y ya.  
  
Reiniciamos y listo, esto lo que hace es ocupar menos HD  
  
enjoy it ![:wink:](/foros/images/smiles/icon_wink.gif)