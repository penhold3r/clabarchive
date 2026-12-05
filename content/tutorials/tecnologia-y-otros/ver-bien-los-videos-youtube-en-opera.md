---
title: "Ver bien los videos YouTube en Opera"
author: Animatek
date: 2006-09-27
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 63107
originalUrl: https://www.cristalab.com/tutoriales/ver-bien-los-videos-youtube-en-opera-c29027l/
---

Seguramente a los usuarios de Opera os habra pasado algo similar... y es que algunos videos de YouTube que se ponen en blogs no se ven ya que no le llega el nombre de la variable o algo asi...  
  
Pues bien, entre en el [Foro de Opera](http://my.opera.com/espanol/forums/forum.dml?id=81) para reportar unas paginas que no me iban bien y me encontre con un tema donde te dicen [como solucionarlo](http://my.opera.com/espanol/forums/topic.dml?id=133520):  
  
Ve a la carpeta donde tengas instalado el Opera... seguramente esta:  
  
**C:\\Archivos de programa\\Opera**  
  
Busca una carpeta llamada **profile** o **profiles** ... y entra en ella...  
Crea la carpeta **scripts** si esque no esta ya... y hay es donde tenemos que guardar este archivito:  
  
[EmbeddedYouTube.js](http://my.opera.com/FyberOptic/homes/files/embeddedyoutube.js)  
  
  
Luego dentro de Opera \[el navegador\] vamos a **Herramientas-->Opciones-->Avanzado-->Contenido-->Opciones de JavaScript** y le ponemos la ruta a la carpeta scripts:  
**C:\\Archivos de programa\\Opera\\profile\\scripts**  
  
Tambien acordaros de tener marcado lo de **Activar JavaScript** en **Herramientas-->Opciones-->Avanzado-->Contenido**  
  
Bueno, luego cierras el navegador y lo vuelves a abrir \[yo siempre hago esto despues de hacer algun cambio en algun programa\]... y listo, se deberian de ver los videos de cualquier blog sin problemas.