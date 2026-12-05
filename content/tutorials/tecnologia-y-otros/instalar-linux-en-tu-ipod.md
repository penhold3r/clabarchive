---
title: "Instalar Linux en tu iPod"
author: Alan
date: 2007-03-13
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 230144
originalUrl: https://www.cristalab.com/tutoriales/instalar-linux-en-tu-ipod-c36171l/
---

[**iPodLinux**](http://www.ipodlinux.org/) es un proyecto que ha logrado instalar el sistema operativo [**Linux**](https://es.wikipedia.org/wiki/Linux) dentro de un reproductor [**iPod**](https://es.wikipedia.org/wiki/Ipod), generando como resultado una interfaz gráfica llamada [**Podzilla**](https://es.wikipedia.org/wiki/Podzilla).  
  
Con **iPodLinux** se puede reproducir video en (casi) cualquier iPod, jugar al [DOOM](http://mundogeek.net/etiqueta/doom), emular una consola [Game Boy](https://es.wikipedia.org/wiki/Game_Boy), etc…  
  
Siguiendo esta guía podrás demostrar que no eres otro usuario de iPod del montón, sino que eres más cool que [Reyner](https://www.cristalab.com/foros/profile.php?mode=viewprofile&u=600) ya que tú instalaste Linux en él.  
  
Lo que necesitamos:  

*   Un iPod soportado (no puede ser [un Nano de segunda generación](https://en.wikipedia.org/wiki/IPod_Nano#Second_generation), [un iPod de 5.5 generación](https://tinyurl.com/33kx6o), ni, obviamente, un Shuffle).  
    
*   Un PC con sistema operativo Windows. No puedes utilizar Linux o OS X ya que utilizaremos un instalador no oficial que corre sólo en Windows, además de que los accesos a las particiones del iPod son diferentes dependiendo del sistema operativo.  
    
*   Un Escritorio limpio. O una carpeta limpia, tú decides.

  
Pre-requisitos  

*   Actualiza tu iPod a la última versión del firmware. Esto lo haces en iTunes, iPod > Pantalla Principal > Actualizar.  
    
*   Asegúrate de que tu iPod tenga modo de disco activado. Esto también lo haces en la pantalla principal de iTunes.  
    
*   Cierra iTunes y mata “iPodService.exe” en la lista de procesos (Ctrl+Alt+Del > Procesos).

  
Instalación  

*   Descarga [esta carpeta comprimida en Zip y extrae “EZiPL.exe”](http://miche.aqua-gero.com/ez/ezipl.zip) en el Escritorio.  
    
*   Corre el archivo. Sólo para que lo sepas, el instalador corre una vez que lo inicias, así que asegúrate de que tienes todo bajo control antes de utilizarlo.

  
Listo, Linux con Podzilla y Loader ya está instalado en tu iPod. Desconecta de modo seguro tu iPod y verás un menú (Loader) con cuatro opciones:  

*   Apple
*   iPodLinux
*   Sleep
*   Disk Mode

  
**Apple** es el sistema de fábrica, el que querrás utilizar cuando conectes tu iPod a tu PC o escuches música. **iPodLinux** es Linux con Podzilla, éste es el que utilizaremos para la mayoría de nuestro experimento. **Sleep** es simplemente un botón de apagado, y **Disk Mode** es un modo de disco de fábrica sin interfaz humana que usarás sólo por si acaso.  
  
Desconecta tu iPod, juega un rato con Podzilla, y descubre sus funcionalidades.  
  
Ahora viene la parte divertida ![:P](/foros/images/smiles/icon_razz.gif)  
  
iDoom  
Para los que no sepan, [DOOM](https://es.wikipedia.org/wiki/Doom) es un juego de [FPS](https://es.wikipedia.org/wiki/Acci%C3%B3n_en_primera_persona) clásico muy básico y entretenido, y éste es su "port" a iPodLinux.  

*   Entra al sistema de Apple y conecta tu iPod a tu PC.  
    
*   Entra a la raíz de tu iPod (desde Mi PC para los ultra-noobs).  
    
*   [Descarga este Zip](http://idoom.hyarion.com/down.php?file=iDoom1_3.zip) y descomprimelo en la raíz de tu iPod.  
    
*   Desconecta tu iPod de modo seguro y entra a _iPodLinux > File Browser > /hp/ > /iDoom/ > iDoom_.  
    
*   iDoom debió de haber empezado. Para jugar utiliza la rueda como un D-Pad y para salir bloquea (hold) y desbloquea tu iPod, después selecciona “Quit Game” y espera unos 6 segundos.

  
Películas  
Esta es un poco más díficil. Pon atención.  

*   [Descarga Smoovepod](http://www.ipodlinux.org/forums/viewtopic.php?t=22106&highlight=smoovepod) e instálalo en tu PC.  
    
*   Una vez instalado, ve a la carpeta de instalación (normalmente C: //Archivos de Programa/Smoovepod) y descomprime la carpeta en Zip que encontrarás ahí en la raíz de tu iPod.  
    
*   Codifica un video que desees en Smoovepod y cólocalo en X: //mvpd/animations, _X://mvpd/movies_, _X://mvpd/musicVideos_, o _X://mvpd/tvshows_, dependiendo el contenido que sea. “X” se refiere a la letra de la raíz de tu iPod.  
    
*   Desconecta tu iPod (en modo seguro, también) e inicia iPodLinux. Ve a _File Browser > /hp/ > /mvpd/ > mv\_player\_m_ y abre el archivo que quieras ver.

  
Y listo, ya tenemos un iPod con Linux. Asegúrate de ver [la wiki de iPodLinux](http://www.ipodlinux.org) y [su foro](http://www.ipodlinux.org/forum/) para obtener respuesta a dudas que tengas acerca de este proyecto, además de encontrar aplicaciones/modificaciones/módulos especiales.  
  
Cualquier duda que tengas respecto a la instalación o utilización de iPodLinux hazla saber aquí y con gusto te ayudaré.  
![^^](/foros/images/smiles/icon_miau.gif)