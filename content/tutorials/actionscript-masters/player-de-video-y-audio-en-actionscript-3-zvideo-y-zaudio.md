---
title: "Player de video y audio en Actionscript 3 ZVideo y ZAudio"
author: Zarate
date: 2009-02-18
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 21402
originalUrl: https://www.cristalab.com/tutoriales/player-de-video-y-audio-en-actionscript-3-zvideo-y-zaudio-c68917l/
---

La mayoría de players de vídeo y audio existentes vienen con su propio _skin_ que puede ser más o menos fácil de modificar pero nunca se adapta 100% a las necesidades del proyecto. ZVideo y ZAudio **no tienen parte gráfica** (botones), solamente proveen una [API](https://es.wikipedia.org/wiki/API) común para el manejo de audio y vídeo. En este [tip](https://www.cristalab.com/tips/) mostraré cómo usarlos.  
  

**Código :**

```
var player:ZVideo = new ZVideo();
player.load(“your_video.flv”);
addChild(player);
```

  
  
En 3 líneas de código se crea el objeto vídeo, se carga el flv y se añade a la DisplayList. Sencillo ¿no? Aun así lo normal es que necesitemos más control, así que vamos a escuchar los eventos:  
  

**Código :**

```
var player:ZVideo = new ZVideo();
player.addEventListener(evLoadProgress.LOAD_PROGRESS,loadProgress);
player.addEventListener(evLoadFinished.LOAD_FINISHED,loadFinished);
player.addEventListener(evPlayerFinished.PLAYER_FINISHED,playerFinished);
player.addEventListener(evOnMetaData.META_DATA,metaData);
player.addEventListener(IOErrorEvent.IO_ERROR,ioError);
player.load(flvPath,true);
```

  
  

*   ZVideo tiene internamente un objeto [Timer](http://livedocs.adobe.com/flash/9.0/ActionScriptLangRefV3/flash/utils/Timer.html) para controlar el estado de la precarga, así que sólo hay que suscribirse a LOAD\_PROGRESS para mostrarla.  
    
*   LOAD\_FINISHED se lanza cuando la carga ha terminado.  
    
*   PLAYER\_FINISHED se lanza cuando el vídeo ha llegado a su fin.  
    
*   META\_DATA se lanza cuando el evento [onMetaData](http://livedocs.adobe.com/flash/9.0/ActionScriptLangRefV3/flash/net/NetStream.html#event:onMetaData) es recibido. **IMPORTANTE**: El objeto MetaData no sigue ningún estándar, [al contrario de lo que ocurre con MP3](https://www.cristalab.com/tips/leer-las-etiquetas-id3-de-un-mp3-en-actionscript-3-c33687l/), desgraciadamente depende del software que se haya utilizado para crear el objeto FLV. Eso quiere decir que un vídeo de Youtube puede venir con cierta información y otro de por ejemplo Vimeo con otra completamente distinta.  
    
*   IO\_ERROR se lanza cuando el vídeo no se ha podido cargar (ver [este post de ASNativos](https://groups.google.com/group/asnativos/browse_thread/thread/e8f6518d519ac499#) para más info).  
    

  
  
Controlar el estado del player es bastante sencillo usando los métodos para ello: _play_, _pause_, _toggle_, _reset_, _getVolume_, _getDuration_, _getTime_, _isPlaying_, etc. Se puede ver un ejemplo completo de uso [aquí](http://as3.demo.zarate.tv/players/bin/) ("_diseño horrendo, pero esa es la idea_", Freddie dixit) y el código fuente [aquí](http://as3.demo.zarate.tv/players/ZVideoDemo.as).  
  
Como he comentado al principio, ambos players ofrecen la misma API ya que implementan la misma interface ([iPlayer](https://zcode.googlecode.com/svn/trunk/as3/tv/zarate/player/iPlayer.as)) lo que quiere decir que hay menos métodos y llamadas que aprender. La idea es que sean sencillos de usar ([KISS](https://en.wikipedia.org/wiki/KISS_principle)) y no hagan más de lo que sea necesario ([YAGNI](https://en.wikipedia.org/wiki/You_Ain%27t_Gonna_Need_It)) así que si alguien necesita algo más completo hay proyectos similares como [Pyro](http://agit8.turbulent.ca/bwp/2009/01/21/pyro-a-video-player-api-for-flash/).  
  
ZVideo y ZAudio forman parte de [ZCode](http://zarate.tv/projects/zcode) así que son código abierto y se pueden modificar/extender según las necesidades del proyecto. Podéis bajar el código fuente desde la página de [Google Code](https://code.google.com/p/zcode/) (bajad sólo la parte de AS3 a no ser que os interese la parte de AS2 y PHP).  
  
Se aceptan ideas, comentarios, insultos, parches... lo que sea : )  
  
Espero que sea útil!  
  
Juan