---
title: "Formato a textos con fuentes embebidas en Flash"
author: Dano
date: 2004-12-09
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 144057
originalUrl: https://www.cristalab.com/tutoriales/formato-a-textos-con-fuentes-embebidas-en-flash-c76l/
---

Darle formato a un texto dinámico embedido, Hay va como:

1.  Abrir una nueva pelicula en Flash.
2.  Abrir la biblioteca (F11)
3.  Darle click al boton de la biblioteca( el del circulo rojo) y luego elejir new Font ó nueva Fuente ( cuadrado rojo)
    
    ![](/images/tutos/embebido/1.jpg)
    
4.  Nos aparece un cuadro con algunas cosas a elejir, vamos ponerle en nombre mifuente, y elejimos la fuente que queramos, por ejemplo "Arial".  
    
    **Nota del paso 4:** No seleccionen fuentes del sistema. Vamos, las del sistema son las mas gachas para este caso asi que no preocupeis, \_sans es un ejemplo.
    
5.  Le damos click con el boton secundario del mouse a la fuente que nos aparece en nuestra biblioteca y lo exportamos para Action Script. Y le dejamos como identificador igual "mifuente" y dejamos palomeado exportar en el primer frame y obio, exportar para action script
6.  Copy, paste and Enjoy:

```
mifor = new TextFormat("mifuente", 14, 0xaaaaaa);
mifor2 = new TextFormat("mifuente", 20, 0x006666);
mifor3 = new TextFormat("mifuente", 24, 0xFFCC00);
createTextField("etiqueta", 1, 10, 10, 500, 200);
with (etiqueta) {
	embedFonts = true;
	wordWrap = true;
	multiline = true;
	text = "No se que poner, mmhh talvez que, este no se como decirlo tu sabes hay veces que nolo pienso te  lo digo en mi mente pero no me animo en fin bye";
}
etiqueta.setTextFormat(0, 15, mifor);
etiqueta.setTextFormat(15, 31, mifor2);
etiqueta.setTextFormat(31, etiqueta.length, mifor3);
```