---
title: "Solución a cuelgues constantes del explorador de Windows"
author: FeNtO
date: 2008-02-01
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 77234
originalUrl: https://www.cristalab.com/tutoriales/solucion-a-cuelgues-constantes-del-explorador-de-windows-c51911l/
---

En algunas ocasiones, al intentar acceder a una determinada carpeta, principalmente de música o vídeo que contiene algún archivo dañado, la ventana del explorador de [Windows](http://www.microsoft.com/spain/windows/default.mspx) se cierra. En este [tip](https://www.cristalab.com/tips/) explicaré de forma sencilla cómo solucionar dicho problema.  
  
Todo lo que necesitamos es borrar el archivo que provoca el error y ocasiona el cierre abrupto del explorador. Para ello debemos ir al menú inicio, pulsar la opción ejecutar y escribir en la caja de texto lo siguiente:  

*   **REGSVR32 /U SHMEDIA.DLL**

  
Después de esta acción aparecerá una ventana que confirma el registro de la librería, con lo cual podrán acceder a la carpeta y eliminar el archivo corrupto.  
  
Posteriormente, deben reestablecer las opciones de Windows, escribiendo en la caja de texto de la opción ejecutar lo siguiente:  

*   **REGSVR32 SHMEDIA.DLL**

  
Esta es la forma más sencilla de hacerlo pero en algunos casos puede no funcionar, en consecuencia deberán implementar un procedimiento un poco más complejo.  
  
Volvemos a la opción ejecutar y abrimos el editor de registro escribiendo:  

*   **regedit**

  
**Nota:** Recomiendo hacer un respaldo de tu registro. Esto se hace haciendo clic en la opción exportar, en el menú archivo del editor. Preferiblemente, debe guardarse en la raíz, en mi caso c:  
  
Luego, debemos dirigirnos a la ruta:  

*   **HKEY\_LOCAL\_MACHINE**  
    
*   **SOFTWARE**  
    
*   **Classes**  
    
*   **CLSID**  
    

  
Esto se hace con la intención de borrar la siguiente carpeta:  

*   **{87D62D94-71B3-4b9a-9489-5FE6850DC73E}InProcServer32**

  
Para borrar la carpeta, la seleccionamos, hacemos clic con el botón derecho y elegimos la opción eliminar. Una vez realizado esto podemos dar por terminado el proceso.