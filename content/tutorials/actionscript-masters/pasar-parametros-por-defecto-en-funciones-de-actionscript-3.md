---
title: "Pasar parámetros por defecto en funciones de Actionscript 3"
author: unknown
date: 2007-10-17
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 23145
originalUrl: https://www.cristalab.com/tutoriales/pasar-parametros-por-defecto-en-funciones-de-actionscript-3-c47192l/
---

[Actionscript 3](https://www.cristalab.com/tips/tags/actionscript_3) introduce la posibilidad de asignar valores por defecto a los parámetros de las funciones que creamos, en este [Tip](https://www.cristalab.com/tips/) les mostraré cómo hacerlo.  
  
Una función con parámetros normalmente sería así:  

**Código :**

```
function saludar(saludo:String):void
{
     trace(saludo);
}

saludar("Hola"); //Hola
```

  
  
Sin embargo si llamamos a la función sin aplicarle un parámetro nos generaría un error.  

**Código :**

```
saludar(); //Error
```

  
  
Para evitar un error podemos asignar un valor al por defecto al parámetro:  

**Código :**

```
function saludar(saludo:String = "Hola"):void
{
     trace(saludo);
}

saludar(); //Hola
```

  
  
Aunque de igual manera podemos modificarlo.  

**Código :**

```
function saludar(saludo:String = "Hola"):void
{

     trace(saludo);

}

saludar("Hello"); //Hello
```

  
  
En caso de que tengamos varios parámetros, deberémos escribir los necesarios (que necesitan que se le asigne un valor para funcionar, por lo cual no pueden tener un valor por defecto) **al principio**.  

**Código :**

```
function saludar(necesario:String, opcional:String = ", como estas?"):void
{
     trace(necesario + opcional);
}

saludar("Hola"); //Hola, como estas?
```

  
  
Si la llamamos a la función sin parámetros generará un error ya que necesita que el primero sea asignado.  

**Código :**

```
saludar(); //Error
```

  
  
De está forma podemos crear funciones más dinámicas y eficientes.  
  
Espero les sea útil. ![^^](/foros/images/smiles/icon_miau.gif) .