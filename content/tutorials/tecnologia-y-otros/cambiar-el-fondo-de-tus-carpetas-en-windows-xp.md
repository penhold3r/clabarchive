---
title: "Cambiar el fondo de tus Carpetas en Windows XP"
author: Angel_of_the_Death
date: 2007-12-29
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 365364
originalUrl: https://www.cristalab.com/tutoriales/cambiar-el-fondo-de-tus-carpetas-en-windows-xp-c50462l/
---

Creo que a más de uno se cansa de ver el anticuado fondo blanco que se origina por defecto, cada vez que creamos una nueva carpeta en nuestro **Windows XP**. Aquí tienen la solución:  
  
Procura seguir todos los pasos correctamente o de lo contrario no te funcionará:  
  
Primero crea una nueva carpeta sobre tu escritorio. Después, **das clic derecho sobre la carpeta creada > Propiedades > Personalizar > Cambiar icono**. Y colocas el que gustes. Das **Aceptar**, y luego abres cualquier editor de texto plano (como el _Bloc de Notas_), donde escribes el siguiente código:  
  

**Código :**

```
[.ShellClassInfo]
[{BE098140-A513-11D0-A3A4-00C04FD706EC}] 
IconArea_Image=wallpapers.jpg
IconArea_Text=0x
```

  
  
Después de que coloques el código anterior, vas a **Archivo > Guardar Como** , y le pones el nombre de **desktop.ini** . Lo guardas en la carpeta que creaste y a la que cambiaste el icono antes. Cuando intentes guardarlo, te aparecerá un mensaje diciendo que ese archivo ya existe, y si deseas remplazarlo. Elige **sí**.  
  
Verás que el icono que pusiste anteriormente a tu carpeta, desaparece y vuelve a la vista normal de una carpeta. Eso indica que lo hiciste bien.  
Ahora consigue una imagen que te guste y colócala dentro de la carpeta, cambiándole el nombre a: **wallpapers.jpg**.  
  
Ahora sal de la carpeta y vuelve a entrar (o pulsa F5). Verás que la imagen que colocaste aparecerá de fondo en tu carpeta.  
  
**Antes:**  

  
![](https://www.cristalab.com/images/tips/hack/fondo-carpeta/1752921antes.jpg)

  
  
**Después:**  

  
![](https://www.cristalab.com/images/tips/hack/fondo-carpeta/1752947despues.jpg)

  
  

  
Nota: En el código anterior, donde dice lo siguiente:  
  
_IconArea\_Image=wallpapers.jpg_  
  
Puedes sustituir : **wallpapers.jpg** por el nombre de tu imagen si no la quieres dejar así.  
  
Ejemplo: _IconArea\_Image= Auto.png_  

  
  
  
Eso es todo y si lo hacen correctamente les funcionara, o al menos a mi sí me funciona, Saludo2... ![^^](/foros/images/smiles/icon_miau.gif)