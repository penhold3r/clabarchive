---
title: "Control de versiones con Flex Builder 3 y SubVersion"
author: andresmaro
date: 2008-03-05
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 24026
originalUrl: https://www.cristalab.com/tutoriales/control-de-versiones-con-flex-builder-3-y-subversion-c53414l/
---

[VSS (SourceSafe)](https://es.wikipedia.org/wiki/SourceSafe), [CVS](https://es.wikipedia.org/wiki/CVS) y [SVN (SubVersion)](https://es.wikipedia.org/wiki/Subversion) son software de [control de versiones](https://es.wikipedia.org/wiki/Sistema_de_control_de_versi%C3%B3n). Muy útiles y a mi parecer indispensables en proyectos donde más de un desarrollador participa. Permite entre otras cosas llevar historial de los cambios hechos al proyecto en cada uno de sus ficheros.  
  
No he usado SourceSafe, no puedo dar mi opinión, pero si he estado usando con mi equipo CVS y SVN SubVersion y con el cambio a Flex 3 tambien tuvimos un par de dolores de cabeza para instalar el plug-in de SubVersion, algo parecido a lo que cita [HernanRivas](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=16889) en [este post](https://www.cristalab.com/tips/53202/instalar-el-plugin-de-vss-en-flex-builder-3)  
Les dejo los pasos para instalar el plug-in en [Flex Builder 3](https://www.cristalab.com/tips/tags/flex) de [SubVersion](https://www.cristalab.com/tips/tags/subversion):  
  

*   Help Menu  
    
*   Software Updates  
    
*   Find and Install  
    
*   Search for New Features to Install  
    
*   Click en Europa Discovery Site  
    
*   Escoger un Mirror  
    
*   Exapndir Europa Discovery Site  
    
*   Exapndir Java Development  
    
*   Seleccionar lo siguiente:  
    
    *   Eclipse plug-in development Environment (PDE)  
        
    *   Java Development Tools (JDT)
    
      
    
*   Aceptar los términos y reiniciar Flex Builder 3

  
Luego se sigue el mismo proceso hasta "Search for New Features to Install",  

*   New Remote Site:  
    
*   Se agrega el sitio "Subversion" (o el nombre que se desee) y la url  
    http://www.polarion.org/projects/subversive/download/eclipse/2.0/update-site/  
    
*   Se agrega el sitio "Conectores" (o el nombre que se desee) y la url  
    http://www.polarion.org/projects/subversive/download/eclipse/2.0/update-site/  
    
*   Escoger un mirror si no está automático.  
    
*   Expandir "Conectores"  
    
    Seleccionar el paquete Subversive Connectors.
    
      
    
*   Expandir "Subversion"  
    
    Seleccionar el paquete Subversive (Incubation).
    
      
    

  
Con esto queda listo el plug-in. Otro pequeño tip, si están detrás de un proxy-firewall deben darle acceso al puerto 3690 para poder trabajar con SVN.  
  
Un buen host de control de versiones es [www.assembla.com](http://www.assembla.com); para los que quieren empezar teniendo un servidor SVN remoto para proyectos privados, tiene una muy buena opción gratuita; y si el proyecto es abierto obviamente esta el Señor Google con [code.google.com/hosting/](https://code.google.com/hosting/). Y obviamente también pueden instalarlo localmente, [más información](http://subversion.tigris.org/).