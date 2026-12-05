---
title: "Instalación del Flash Player Detection Kit"
author: Elecash
date: 2006-04-11
category: flash-basico
categoryName: "Flash Básico"
views: 61938
originalUrl: https://www.cristalab.com/tutoriales/instalacion-del-flash-player-detection-kit-c21428l/
---

Macromedia ha puesto a la disposición un kit de detección y auto-actualización del Flash Player. Cualquier navegador con un Flash Player 6.0 (r95) o superior puede utilizar esta utilidad que va genial, ya que, por ejemplo, si en tu página se necesita Flash Player 8.0 pero se puede entrar con Flash Player 6, pues probablemente el usuario no vea mucho contenido y crea que esa página esta mal.  
  
Ahora podemos solucionar ese eterno problema...  
  
1\. Primero bajar el Flash Player Detection Kit de la página de Macromedia.  
  
http://www.macromedia.com/software/flashplayer/download/detection\_kit/  
  
2\. Descomprime el archivo .zip y copia los archivos playerProductInstall.as, playerProductInstallCallback.as, playerProductInstall.swf y playerProductInstall.html a la carpeta de tu archivo .swf al cual le quieras añadir el Kit de detección.  
  
3\. Abre el playerProductInstall.html y cambia lo siguiente:  

var oeTags = '<object classid="clsid:D27CDB6E-AE6D-11cf-96B8-444553540000"'  
\+ 'width="**TUANCHO**" height="**TUALTO**"'  
\+ 'codebase="http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab">'  
\+ '<param name="movie" value="**TUARCHIVO.SWF**" /><param name="quality" value="high" /><param name="bgcolor" value="#FFFFFF" />'  
\+ '<embed src="**TUARCHIVO.SWF**" quality="high" bgcolor="#FFFFFF" '  
\+ 'width="**TUANCHO**" height="**TUALTO**" name="detectiontest" aligh="middle"'  
\+ 'play="true"'  
\+ 'loop="false"'  
\+ 'quality="high"'  
\+ 'allowScriptAccess="sameDomain"'  
\+ 'type="application/x-shockwave-flash"'  
\+ 'pluginspage="http://www.macromedia.com/go/getflashplayer">'  
\+ '<\\/embed>'  
\+ '<\\/object>';

  
Este archivo será el que contiene el Flash, así que deberías nombrarlo como index.html o el nombre que le toque.  
  
4\. Abre tu archivo de Flash y el playerProductInstall.fla que hay en los archivos que has descargado del Kit de detección. En playerProductInstall.fla copia los clips AutoUpdater y AutoUpdaterClip que hay en la biblioteca y pegalos en la biblioteca de tu archivo de Flash. En el primer fotograma de tu película de Flash pon el clip AutoUpdater centrado en la pantalla, no se verá, solo esta de forma simbólica.  
  
5\. Con esto debería bastar.  
  
Deu!