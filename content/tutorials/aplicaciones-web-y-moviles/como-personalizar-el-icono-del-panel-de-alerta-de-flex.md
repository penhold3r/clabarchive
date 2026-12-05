---
title: "Cómo personalizar el icono del panel de Alerta de Flex"
author: Zguillez
date: 2007-10-30
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 19589
originalUrl: https://www.cristalab.com/tutoriales/como-personalizar-el-icono-del-panel-de-alerta-de-flex-c47847l/
---

En este sencillo [tip](https://www.cristalab.com/tips/) mostraré cómo se puede personalizar el icono que aparece en los paneles de alerta de una aplicación [Flex](https://www.cristalab.com/tips/tags/flex).  
  
Lo único que deberemos hacer es crear un par de variables e incrustarles los archivos de imágen  
  

**Código :**

```
[Embed(source="img/alert1.png")]
private var icono:Class;

[Embed(source="img/alert2.png")]
private var icono_grande:Class;
```

  
  
Estos serían los pngs del ejemplo:  
  

![](https://www.cristalab.com/images/tips/flex/icon-alert/img/alert1.png)  
_alert1.png_  
  
![](https://www.cristalab.com/images/tips/flex/icon-alert/img/alert2.png)  
_alert2.png_

  
  
Y para lanzar el panel de alerta crearíamos una función de la siguiente manera:  
  

**Código :**

```
private function alerta():void {
       var titulo:String = "Alerta!";
       var texto:String = "Este es un texto de alerta falso, este es un texto de alerta falso, este es un texto de alerta falso, este es un texto de alerta falso, este es un texto de alerta falso, este es un texto de alerta falso, este es un texto de alerta falso";
       alert = Alert.show(texto, titulo, 4, null, null, icono_grande);
       alert.titleIcon = icono;
}
```

  

   

  
  
[Código completo](https://www.cristalab.com/images/tips/flex/icon-alert/Alerta.mxml) del ejemplo.