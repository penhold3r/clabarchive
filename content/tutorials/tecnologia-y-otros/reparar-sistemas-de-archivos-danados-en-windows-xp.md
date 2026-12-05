---
title: "Reparar sistemas de archivos dañados en Windows XP"
author: FeNtO
date: 2007-06-01
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 808030
originalUrl: https://www.cristalab.com/tutoriales/reparar-sistemas-de-archivos-danados-en-windows-xp-c40257l/
---

Si utilizamos [Windows XP](https://es.wikipedia.org/wiki/Windows_XP) nos podemos encontrar con una pantalla azul al inicio del arranque del sistema operativo, en los casos como el que después de una instalación apagamos el ordenador sin ir al clásico _Inicio -> Apagar Equipo -> Apagar_. Esto ocurre cuando se corrompe el sistema de archivos y puede ser arreglado.  
  
Es posible solucionarlo sin quebraderos de cabeza. Necesitaremos arrancar el ordenador desde el CD, para ello necesitaremos el disco de WinXP. Seguiremos estos pasos:  

*   Insertar el cd de Windows XP en la bandeja de CD  
    
*   Reiniciar y presionar cualquier tecla para iniciar desde CD cuando el sistema lo pida  
    
*   En la pantalla que nos menciona si es reparación presionar "**R**" para entrar en ese modo  
    
*   Selecciona la partición donde se encuentra el sistema operativo  
    
*   Si tienes contraseña de administrador, ponla, si no simplemente presiona **Enter**  
    
*   Te aparecerá una linea de comando donde teclearas esto **chkdsk /r**  
    
*   Después que termine el proceso, escribir **exit** para reiniciar, saca el CD para que inicie desde el disco duro y listo tu máquina debe de funcionar

  
La otra opción es que el disco duro tenga un **cable IDe de 40 hilos** y necesite uno de **80** (los hilos son más delgados)  
  
También lo he resuelto poniendo el disco dañado como esclavo en una máquina con WinXP, al iniciar hará una comprobación, al terminar de cargar apagaremos.