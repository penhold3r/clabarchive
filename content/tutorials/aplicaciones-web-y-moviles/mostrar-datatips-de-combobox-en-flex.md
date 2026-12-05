---
title: "Mostrar DataTips de ComboBox en Flex"
author: master_of_puppetz
date: 2010-01-09
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 13712
originalUrl: https://www.cristalab.com/tutoriales/mostrar-datatips-de-combobox-en-flex-c83098l/
---

Los que hemos trabajado en [Flex](https://www.cristalab.com/tags/flex/), ya sea con Listas o ComboBox hemos visto que algunas veces las etiquetas de cada _item_ rebasan el tamaño del control provocando que esta no se vea por completo, para control List podemos resolver eso fácilmente poniendo en _true_ la propiedad [showDataTips](http://livedocs.adobe.com/flex/3/langref/mx/controls/listClasses/ListBase.html#showDataTips), sin embargo para el ComboBox no hay algo tan directo como esto.  
  
La solución es crear un [dropdownFactory](http://livedocs.adobe.com/flex/3/langref/mx/controls/ComboBox.html#dropdownFactory), con esto creamos una nueva instancia del control List (pues el control que aparece en el drop down del ComboBox es un List) y podrémos modificar las propiedades que necesitemos, para este caso, que muestre dataTips y especificar quien será el dataTip o bien, crear una función para que sea la que despliegue la información.  
  
El código en [AS3](https://www.cristalab.com/tags/actionscript_3/) quedaría así:

**Código :**

```
private var ddf:ClassFactory
private var dp_ac:ArrayCollection = new ArrayCollection([
   {etiqueta: "Texto un poco laaaaaargo"},
   {etiqueta: "Texto un poco laaaaaargo"},
   {etiqueta: "Texto un poco laaaaaargo"},
   {etiqueta: "Texto un poco laaaaaargo"},
   {etiqueta: "Texto un poco laaaaaargo"},
   {etiqueta: "Texto un poco laaaaaargo"},
   {etiqueta: "Texto un poco laaaaaargo"}
]);

// donde init se dispara en el creationComplete del .mxml
private function init():void
{
   ddf = new ClassFactory(List);
   var propiedades:Object = {
      showDataTips: true,
      dataTipField: "etiqueta"
   }
   ddf.properties = propiedades;
   var cb:ComboBox = new ComboBox();
   cb.dropdownFactory = ddf;
   cb.dataProvider = dp_ac;
   cb.width = 75;
   cb.labelField = "etiqueta";
   this.addChild(cb);
}
```

  
  
En caso de que el ComboBox se haga desde el MXML el código sería así (eliminando desde _var cb:ComboBox = new ComboBox();_ hasta _this.addChild(cb);_ del código anterior):  

**Código :**

```
<mx:ComboBox id="cb" dataProvider="{dp_ac}" dropdownFactory="{ddf}" width="75" labelField="etiqueta"/>
```

  
Y ya al momento de ejecución se vería como la siguiente imagen:  

![](http://l4c.me/uploads/combobox-1263009640_full550.png)