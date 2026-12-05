---
title: "Selecciona todos tus amigos para invitar a eventos de Facebook"
author: LeonidasEsteban
date: 2013-06-25
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 98799
originalUrl: https://www.cristalab.com/tutoriales/selecciona-todos-tus-amigos-para-invitar-a-eventos-de-facebook-c110897l/
---

Esto es un tutorial muy sencillo de un caso de uso que tuve recientemente al compartir un evento. Seleccionar todos tus amigos para invitarlos a un evento en Facebook como **[Mejorando.la (mini) Conferencia](https://www.facebook.com/events/155637354621074/)**. Aquí puedes hacerlo en un sólo click con un pedacito de Javascript.  
  
Primero ve a la página de tu evento, yo te recomiendo usar este (no se rompe) **[Evento de test](https://www.facebook.com/events/155637354621074/)**  
  

![](http://i.imgur.com/htPi7aH.png)

  

## Paso 2

  
Dale click a "_Invite Friends_" y se te abrirá una ventana para seleccionar a tus amigos.  

![](http://i.imgur.com/fcu28cu.png)

  
  

## Paso 3

  
Haz scroll hasta que se muestren todos tus amigos (_mueve la página hacia abajo_)  
  
Y este es el paso aburrido cuando queremos hacer esto rapidamente. Feel like a hacker: Abramos la consola de depuración de su navegador favorito (chrome yo lo sé)  
  
**F12** en Windows  
**Command + Alt + i** en Mac  
  
Y sólo pega estas lineas y pulsa ENTER  

**Código :**

```
for(i=0; i < 5000; i++){
    document.getElementsByClassName('checkbox')[i].checked= true;
}
```

  
  

![](http://i.imgur.com/Vy5H2DO.png)

  
¡¡Listo!! Ya tenemos a todos nuestros amigos seleccionados para mandarles la invitacion.