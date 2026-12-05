---
title: "Manipular los cursores del mouse en Flash Player 10"
author: unknown
date: 2008-10-29
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 29381
originalUrl: https://www.cristalab.com/tutoriales/manipular-los-cursores-del-mouse-en-flash-player-10-c63303l/
---

Al crear aplicaciones donde el usuario interactúa con los elementos del escenario es necesario darle señales y pistas sobre cómo se puede manipular al objeto en cuestión. Una de ellas son los cursores del mouse.  
  
Con [Actionscript 3](https://www.cristalab.com/tags/actionscript_3/) podemos cambiar de cursor fácilmente aplicando unas cuantas lineas de código.  
  
_**Nota:** Es necesario utilizar Flash Player 10_  
  
Veamos los códigos y los cursores que obtendremos:  

**Código :**

```
Mouse.cursor = MouseCursor.ARROW;
```

![](https://www.cristalab.com/images/tips/actionscript/cursores/cursores01.png)

  

**Código :**

```
Mouse.cursor = MouseCursor.BUTTON;
```

![](https://www.cristalab.com/images/tips/actionscript/cursores/cursores02.png)

  

**Código :**

```
Mouse.cursor = MouseCursor.HAND;
```

![](https://www.cristalab.com/images/tips/actionscript/cursores/cursores03.png)

  

**Código :**

```
Mouse.cursor = MouseCursor.IBEAM;
```

![](https://www.cristalab.com/images/tips/actionscript/cursores/cursores04.png)

  
  
Conociendo esto podemos realizar el cambio, por ejemplo, con un MOUSE\_OVER:  
  

**Código :**

```
function useButtonCursor(e:MouseEvent):void
{
    Mouse.cursor = MouseCursor.BUTTON;
}
button.addEventListener(MouseEvent.MOUSE_OVER, useButtonCursor);
```

  
  
Aquí un ejemplo:  
  

   

  
El uso inteligente de esta opción puede mejorar drasticamente la [usabilidad](https://www.cristalab.com/tags/usabilidad/) de una aplicación web.