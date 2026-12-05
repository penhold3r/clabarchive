---
title: "Cómo saber los días de un año en Flash"
author: Cep
date: 2006-11-20
category: flash-basico
categoryName: "Flash Básico"
views: 21783
originalUrl: https://www.cristalab.com/tutoriales/como-saber-los-dias-de-un-ano-en-flash-c31115l/
---

Siguiendo con el ejemplo [pasado](https://www.cristalab.com/tips/30426/como-saber-cual-es-el-ultimo-dia-de-un-mes-en-flash), en este ejemplo veremos como sacar de una fecha (año/mes/día) los días que han transcurrido desde el inicio de el año:  
  

**Código :**

```
function lastDayInMonth(year:Number, month:Number, date:Date):Number {
   var nDate:Date = (!date) ? new Date(year, month, 31) : new Date(date.getFullYear(), date.getMonth(), 31);
   return (nDate.getMonth() == month) ? 31 : 31-nDate.getDate();
}
function getDayOfYear(year:Number, month:Number, day:Number, date:Date):Number {
   if(date){
      year = date.getFullYear();
      month = date.getMonth();
      day = date.getDate();
   }
   for (var x = 0; x<month; x++) {
      day += lastDayInMonth(year, x, null);
   }
   return day;
}
```

  
Como se usa:  

**Código :**

```
trace(getDayOfYear(2006, 9, 25)); // regresa 298
trace(getDayOfYear(null, null, null, new Date(2006, 11, 31))); // regresa 365
```