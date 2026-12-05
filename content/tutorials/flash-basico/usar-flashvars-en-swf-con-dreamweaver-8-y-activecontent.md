---
title: "Usar FlashVars en SWF con Dreamweaver 8 y ActiveContent"
author: rosvel
date: 2006-08-01
category: flash-basico
categoryName: "Flash Básico"
views: 66368
originalUrl: https://www.cristalab.com/tutoriales/usar-flashvars-en-swf-con-dreamweaver-8-y-activecontent-c26776l/
---

Así es, algunos ya lo habran usado para pasar variables de html a flash y antes recurrían al tag PARAM y asuntos por el estilo, o simplemente se iban a usar el SWFOBJECT. Ahora que Microsoft perdió la famosa demanda de EOLAS y que ![:alabado:](/foros/images/smiles/icon_alabanza.gif) Adobe ![:alabado:](/foros/images/smiles/icon_alabanza.gif) sacó el parche para Dreamweaver (v. 8.0.2), al insertar un flash en nuestro HTML nos genera con código en Javascript para saltar esa restricción y evitar el cuadro gris que saldría en estos SWF. Ese código tendria un aspecto similar a este:  

**Código :**

```
AC_FL_RunContent( 'codebase','http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0','width','elancho','height','elalto','src','nombredelflashsinterminacionswf','quality','high','pluginspage','http://www.macromedia.com/go/getflashplayer','movie','nombredelflashsinterminacionswf' );
```

  
Pues ahora Adobe nos ha facilitado las cosas, FlashVars pasa a ser una propiedad más en ese código Javascript, quedando algo así:  

**Código :**

```
AC_FL_RunContent( 'codebase','http://download.macromedia.com/pub/shockwave/cabs/flash/swflash.cab#version=7,0,19,0','width','elancho','height','elalto','src','nombredelflashsinterminacionswf','quality','high','pluginspage','http://www.macromedia.com/go/getflashplayer','movie','nombredelflashsinterminacionswf' , 'FlashVars','lavariable=el valor de la variable');
```

  
Con respecto al flash, como carga el valor, sigue exactamente igual  

**Código :**

```
tu_campo_de_texto.text = _root.lavariable;
```

  
Ojala esto ayude ha alguien más...pues despues de mas de 1 día googleando, armar y desarmar código, dimos con esta solución.  
  
Saludos  
  
PD. Si hay problemas de tildes u ortografía en este artículo, es culpa del navegador, sin importar el que sea.