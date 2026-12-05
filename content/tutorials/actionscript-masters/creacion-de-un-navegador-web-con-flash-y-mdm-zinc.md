---
title: "Creación de un Navegador Web con Flash y Mdm Zinc"
author: unknown
date: 2007-11-06
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 35701
originalUrl: https://www.cristalab.com/tutoriales/creacion-de-un-navegador-web-con-flash-y-mdm-zinc-c48176l/
---

En este [tip](https://www.cristalab.com/tips/) explicaremos como crear nuestro propio navegador web mediante [flash](https://www.cristalab.com/tips/tags/flash) y [mdm zinc](http://www.multidmedia.com/).  
  
Mediante la clase "mdm.Browser" nos podemos crear una instancia de un Internet Explorer dentro de nuestra película flash. Las especificaciones que le podemos mandar son:  

**Código :**

```
mdm.Browser(x:Number, y:Number, width:Number, height:Number, object:String, border:Boolean):Void
```

  
  
Un ejemplo de como usarlo sería:  
  

**Código :**

```
myBrowser = new mdm.Browser(0, 0, 400, 350, "http://www.cristalab.com/", true)
```

  
  
Para que funcione correctamente debemos tener instalado Internet Explorer 5 o superior, en caso de tener Windows o Safari en caso de ser usuario Mac OSX .  
  
Utilizando algunos métodos extras de la clase mdm.Browser tales como Browser.back(),Browser.goto(),Browser.refresh() o Browser.forward() podríamos montar un mininavegador en nuestra propia aplicación. Cómo ejemplo podéis observar el siguiente que hemos hecho.  
  

**Código :**

```
myBrowser = new mdm.Browser(0, 40, "100%", 360,  "http://www.cristalab.com", true);
myBrowser.show();

bot_atras.onRelease=function(){
   myBrowser.back();
}
bot_delante.onRelease=function(){
   myBrowser.forward();
}
bot_refresh.onRelease=function(){
   myBrowser.refresh();
}
bot_home.onRelease=function(){
   myBrowser.goto("http://www.cristalab.com/");
}
myBrowser.onDocumentComplete = function(myObject){
   mdm.Forms.MainForm.title = myBrowser.title+" - Navegador Web by One - yeah!";
   texto_txt.text=myObject.url;
}
//Listener para cuando se pulsa Enter
alPulsarEnter = new Object();
alPulsarEnter.enter = function() {
   myBrowser.goto(texto_txt.text);
};

texto_txt.addEventListener("enter", alPulsarEnter);
stop();
```

  
  

![](https://www.cristalab.com/images/tips/flash/navegador-zinc/navegador.jpg)

  
  
Nota: En este tip hemos usado Flash CS3 y AS2. Pero debería funcionar sin muchos cambios de fondo en otras versiones.  
  
La única pega es que en windows, en el fondo, lo que usaremos será un IE.  
  
[Archivos del ejemplo](https://www.cristalab.com/images/tips/flash/navegador-zinc/cristalab_navegador.rar).