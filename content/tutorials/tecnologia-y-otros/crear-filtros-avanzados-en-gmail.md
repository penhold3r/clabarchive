---
title: "Crear filtros avanzados en Gmail"
author: Bleend
date: 2007-09-30
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 55546
originalUrl: https://www.cristalab.com/tutoriales/crear-filtros-avanzados-en-gmail-c46389l/
---

Sin duda alguna, los filtros de Gmail nos han ayudado a todos en la organización de nuestro correo. Quién no tiene como mínimo un filtro? Lo que pocos saben es que estos pueden tener muchas más opciones, y filtrar cosas usando la sintaxis de los parámetros de [búsqueda avanzada de gmail](https://mail.google.com/support/bin/answer.py?answer=7190&topic=1578).  
  
Anteriormente, usando ese tipo de parámetros ya hicimos [cosas c00l con el Spam](https://www.cristalab.com/tips/39349/eliminar-el-spam-de-tu-cuenta-de-gmail-de-forma-automatica). (pueden chequear en ese link cómo crear filtros)  
  
Aquí una lista copiada del link de google anterior.  

![](https://www.cristalab.com/images/tips/google/listaxp0.png)

  
  
Por ejemplo, puedes filtrar y poner en una misma etiqueta todos los mensajes que sean de **antes o después de una fecha concreta**, o bien todos los emails que tengan archivos adjuntos. Además, puedes juntar las 2 condiciones con estructuras condicionales.  
  
Al hacer los filtros, siempre escribiremos en la parte de "**Contiene las palabras**", puesto que si escribimos en el campo de "Asunto", hará lo mismo que "**subject:**" y con los demás igual.  
  

![](https://www.cristalab.com/images/tips/google/2.png)

  
  
Supongamos unos filtros hipotéticos:  
Por ejemplo, si algún día queremos **filtrar por los correos con ficheros adjuntos** para mandarlo a otra cuenta de correo como backup o borrarlos o lo que quieras, simplemente escribimos:  

has:attachment

Y te marcará todos los mails con algún tipo de documento adjunto  
  
Si no queremos filtrarlos todos, podemos buscar los **correos con adjuntos que recibimos antes de una fecha determinada**:  

has:attachment before:2006/01/01

(el espacio actúa como operador de adición)  
  
También existe la posibilidad de filtrar a partir del formato de archivo adjunto. Por ejemplo, si queremos filtrar los correos con archivos adjuntos de un formato concreto, simplemente filtramos por ficheros con extensiones, como por ejemplo mp3, pps y jpg:  

filename: mp3 | pps | jpg

  
  
Ah ![^^](/foros/images/smiles/icon_miau.gif) Es sencillo, ¿no?  
Seguro que les es útil. ![(y)](/foros/images/smiles/icon_thumbs.gif)