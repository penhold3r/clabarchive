---
title: "Manejo de condicionales múltiples en Actionscript 3"
author: unknown
date: 2008-01-05
category: actionscript-masters
categoryName: "Actionscript Masters"
views: 45016
originalUrl: https://www.cristalab.com/tutoriales/manejo-de-condicionales-multiples-en-actionscript-3-c50698l/
---

Cuando tenemos la necesidad de tomar una decisión basada alguna condición utilizamos el condicional **if**, pero algunas veces debemos comprobar varios datos para saber que hacer.  
Es aquí cuando entran los **condicionales múltiples**, es este [tip](https://www.cristalab.com/tips/) veremos como utilizarlos.  
  
Los condicionales son:  

  
*   **AND (&&)**  
    
*   **OR (||)**  
    
*   **NOT (!)**  
    

  
En antiguas versiones de Actionscript era posible utilizar estos operadores escribiéndolos como palabra pero **en AS3 sólo es posible utilizarlos escribiendo su signo**.  
  

## AND (&&)

  
Este operador ejecuta el código sólo si las dos condiciones son verdaderas.  

**Código :**

```
if((1 == 1) && (1 < 2)) //Si uno es igual a uno y uno es menor que dos
{
   trace("True"); //True
}
```

  
  

## OR (||)

  
Ejecuta el código si alguna de las condiciones es verdadera.  

**Código :**

```
if((1 == 4) || (1 < 2)) //Si uno es igual a cuatro o uno es menor que dos
{
   trace("True"); //True, la condicion de la derecha es verdadera
}
```

  
  

## NOT (!)

  
Ejecuta el código si la condición es contraria.  

**Código :**

```
var lloviendo:Boolean = false;

if(!(lloviendo == true))
{
   trace("No está lloviendo"); //Si no se hubiera colocado el [b]![/b], no se ejecutaría el trace
}
```

  
  
Con estos condicionales podremos estructurar mejor nuestro código y reducir la aparición de **if** innecesarios.