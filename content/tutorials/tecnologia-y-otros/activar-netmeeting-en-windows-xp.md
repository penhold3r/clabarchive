---
title: "Activar Netmeeting en Windows XP"
author: Blackdragon
date: 2009-11-30
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 28353
originalUrl: https://www.cristalab.com/tutoriales/activar-netmeeting-en-windows-xp-c81265l/
---

Aunque en muchos casos **Netmeeting** sea una herramienta que ya no se utilice, yo constantemente debo hacer conexiones a otros equipos por medio de esta herramienta por políticas de la empresa.  
  
He encontrado que en algunos equipos no está instalado Netmeeting (Como por ejemplo los WinXP que te instalan todo del mismo CD) y no es posible agregarlo por la opción de agregar o quitar programas del panel de control. Tampoco funciona instalándolo desde el ejecutable que se puede descargar en la web, ya que sale que la versión del sistema operativo no es compatible con el netmeeting.  
  
Para poder instalarlo nuevamente debemos tener a la mano:  

1.  CD de instalación de [Windows](https://www.cristalab.com/tags/windows/) **XP** (normal, no el de versiones modificadas)  
    
2.  De una máquina que tenga el netmeeting copiar el archivo MSNETMTG.INF a un dispositivo USB.

  
Luego de tener lo mencionado, debemos hacer el siguiente procedimiento:  

1.  Copiar el archivo mencionado en el disco duro (puede ser en el escritorio o donde quieran).  
    
2.  En la opción Ejecutar (Win+R) escribimos el siguiente comando, teniendo en cuenta las mayúsculas:  
    
    **Código :**
    
    ```
    %SystemRoot%/System32/rundll32.exe setupapi, InstallHinfSection NetMtg.Remove 132 msnetmtg.inf
    ```
    
      
    
3.  Puede que salga un mensaje de error al ejecutar esta línea, lo que quiere decir que el archivo no se encuentra en el disco. Esta línea la podemos utilizar cuando nuestro equipo tenga el netmeeting pero esté dañado y no se deje reparar.  
    
4.  Ahora, debemos buscar el archivo mencionado en el paso 1, le damos clic derecho al archivo y escogemos la opción "Instalar".

  
De ahí empezará a realizar la instalación del netmeeting y nos va a pedir el CD de **XP**. Después de terminado debemos reiniciar el equipo y listo, ya podemos iniciar la aplicación con el comando "conf".  
  
Espero les sirva el tip, no duden en preguntar.