---
title: "Cómo ocultar o mostrar la papelera de reciclaje en Windows"
author: Kinduff
date: 2007-10-14
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 93786
originalUrl: https://www.cristalab.com/tutoriales/como-ocultar-o-mostrar-la-papelera-de-reciclaje-en-windows-c47025l/
---

¿Cuantas veces has querido un escritorio límpio y sencillo pero la maldita papelera no te deja? En este [Tip](https://www.cristalab.com/tips/) te explicaré con 2 sencillos códigos de registro cómo **ocultar o mostrar la papelera de Windows**.  
  
Lo primero que vamos a hacer es abrir nuestro **bloc de notas** en **"Inicio > Todos los programas > Accesorios > Bloc de notas"**, una vez allí copiamos y pegamos exactamente el siguiente código:  

**Código :**

```
REGEDIT4
 
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\HideDesktopIcons]
 
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\HideDesktopIcons\ClassicStartMenu]
"{645FF040-5081-101B-9F08-00AA002F954E}"=dword:00000001
 
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\HideDesktopIcons\NewStartPanel]
"{645FF040-5081-101B-9F08-00AA002F954E}"=dword:00000001
```

  
  
Lo guardamos como: ocultar**.reg** . Fíjate bien en la extensión que sea **.reg** porque si no, no funciona.  
  
Ahora nos vamos a donde lo guardamos y le damos doble clic, nos saldrá una advertencia y hacemos clic en "**Si**", nos saldrá una confirmación, hacemos clic en acepta y listo! Nuestra papelera esta oculta pero no esta oculta.. ¿Por qué? Por que el proceso explorer no esta actualizado para esto hacemos la combinación de teclas **Ctrl + Alt + Supr**, nos vamos a la paleta **"Procesos"** y buscamos un proceso llamado **"explorer.exe"** lo seleccionamos y le damos clic en el botón **"Finalizar tarea"**, enseguida nos vamos a la paleta **"Aplicaciones"** y le damos clic en **"Tarea nueva..."** y escribimos en el cuadro de texto: **explorer.exe**  
  
Y listo! nuestra papelera ya no esta en nuestro escritorio. Pero no esta del todo eliminada solo esta oculta y puedes acceder a ella a través del explorador de Windows.  
  
Para hacerla aparecer hacemos un nuevo documento de texto en el bloc de notas con el siguiente código:  

**Código :**

```
REGEDIT4
 
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\HideDesktopIcons]
 
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\HideDesktopIcons\ClassicStartMenu]
"{645FF040-5081-101B-9F08-00AA002F954E}"=dword:00000000
 
[HKEY_CURRENT_USER\Software\Microsoft\Windows\CurrentVersion\Explorer\HideDesktopIcons\NewStartPanel]
"{645FF040-5081-101B-9F08-00AA002F954E}"=dword:00000000
```

  
  
Guárdalo como: mostrar**.reg** . Y repetimos el paso de la actualización del explorer.  
  
\*Nota: Si se te hace muy complicado el paso de actualización del explorer puedes simplemente reiniciar tu PC