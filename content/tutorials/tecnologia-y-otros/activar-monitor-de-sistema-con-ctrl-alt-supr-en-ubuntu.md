---
title: "Activar Monitor de Sistema con Ctrl-Alt-Supr en Ubuntu"
author: Jorgelig
date: 2006-10-29
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 45794
originalUrl: https://www.cristalab.com/tutoriales/activar-monitor-de-sistema-con-ctrl-alt-supr-en-ubuntu-c30214l/
---

Para los que ya están acostumbrados al maligno Ctrl+Alt+Supr, puedes asignarle este juego de teclas para lanzar el monitor de sistema de Ubuntu:  
  

![](http://static.flickr.com/111/282762403_5a72c68614_o.png)

  
Es tan sencillo como abrir la consola \[Aplicaciones->Accesorios->Terminal...\] y escribir ésta linea:  

**Código :**

```
gconftool-2 -t str --set /apps/metacity/global_keybindings/run_command_9 "<Control><Alt>Delete"
```

Y después esta otra:

**Código :**

```
gconftool-2 -t str --set /apps/metacity/keybinding_commands/command_9 "gnome-system-monitor"
```

  
No le veo mucho enredo, pero también puedes habilitarlo con el [Automatix](https://www.cristalab.com/tips/30211/instalar-y-usar-automatix-en-ubuntu)