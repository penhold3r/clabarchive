---
title: "Sobrecarga de métodos en clases de ActionScript 3"
author: Dano
date: 2007-08-11
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 22659
originalUrl: https://www.cristalab.com/tutoriales/sobrecarga-de-metodos-en-clases-de-actionscript-3-c43891l/
---

Respondiendo a un [post](https://www.cristalab.com/foros/t43848.html), salió un pequeño tip, que a mas de uno le puede ayudar.  
  
La [sobrecarga](https://es.wikipedia.org/wiki/Sobrecarga) ([OOP](https://es.wikipedia.org/wiki/Programaci%C3%B3n_orientada_a_objetos)), en términos comunes, es poder tener en una clase, dos métodos que se llaman igual, pero tienen diferentes argumentos(ya sea en cantidad y/o Datatype).  
  
La sobrecarga no se puede en [actionscript](https://www.cristalab.com/tips/tags/actionscript), pero se puede pseudo implementar, jugando con el número de argumentos y el datatype de los mismos.  
  
Vamos a demostrar una forma de ejecutarla, la sobrecarga se aplicará dependiendo el DataType del argumento(una de las formas mas comunes de uso).  
Aqui el ejemplo:  

**Código :**

```
class TuClase
{
  public function TuClase():void
  {
  }
  public function DoIt(obj:*):void
  {
    if( obj is ComboBox ){
      DoCombo(obj);
      return ;
     }
     if( obj is DataGrid)
     {
       DoDataGrid(obj);
       return ;
      }
      //Enviamos un warning para avisar que no hay ningún método compatible
      trace("No existe ningún método compatible para los argumentos dados");
      }
      public function DoCombo(obj:ComboBox):void
      public function DoDataGrid(obj:DataGrid):void
}
```

  
  
Saludos ![^^](/foros/images/smiles/icon_miau.gif)