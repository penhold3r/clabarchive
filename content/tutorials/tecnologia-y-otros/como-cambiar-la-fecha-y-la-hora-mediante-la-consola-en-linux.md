---
title: "Cómo cambiar la fecha y la hora mediante la consola en Linux"
author: elav
date: 2008-12-11
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 63976
originalUrl: https://www.cristalab.com/tutoriales/como-cambiar-la-fecha-y-la-hora-mediante-la-consola-en-linux-c65591l/
---

A veces se nos hace necesario cambiar la hora de nuestro sistema, y los entornos de escritorio para [Linux](https://www.cristalab.com/tags/linux/) como Gnome o KDE nos brindan esa opción en las preferencias del applet de tiempo o de hora. Pero en Xfce y _LX__DE_ se nos hace un poco más difícil, ya que no contamos con un método sencillo a través de una interfaz gráfica. Pero cambiar la hora mediante la consola es muy fácil, para ello ejecutamos como root:  
  

**Código :**

```
date -s “2008/11/25 15:35″
```

  
  
Y listo, debe funcionar.