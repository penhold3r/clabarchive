---
title: "Bug al leer XML en Actionscript 3"
author: lucasmoyano
date: 2011-09-12
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 11721
originalUrl: https://www.cristalab.com/tutoriales/bug-al-leer-xml-en-actionscript-3-c100555l/
---

Este **bug de [AS3](https://www.cristalab.com/tags/actionscript_3/)** hizo que perdiera el día. Hoy lo comparto para que no les suceda lo mismo ![:)](/foros/images/smiles/icon_happy.gif)  
  

**Código :**

```
hacerAlgo();
function hacerAlgo():void
{
   switch(1) 
   {
      case 1:            
         var xml:XML = 
            <root ver="0.1">
               <contenido id="2">
                  Prueba
               </contenido>
            </root>;
   
         var resultado:XMLList = xml..contenido.(@id == 2);
         trace( resultado )
         break;
   }
}
```

  
  
El trace de este código devuelve "null", cuando debería devolver "Prueba".  
  
Este es el mínimo de cosas que tiene que haber para que ocurra:  

  
*   Una función  
    
*   Un switch  
    
*   Una variable XMLList que guarde una consulta de [XML](https://www.cristalab.com/tags/xml/) de comparación  
    

  
  
**Soluciones:**  

  
2.  Declarar la variable resultado al principio de la función  
    
3.  Usar un If o Else en vez de un switch  
    
4.  Ejecutar el contenido del case en una función aparte  
    

  
  
Espero que les sirva ![:D](/foros/images/smiles/icon_sunrise.gif)