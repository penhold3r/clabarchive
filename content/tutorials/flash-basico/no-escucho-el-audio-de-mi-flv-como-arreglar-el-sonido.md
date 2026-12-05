---
title: "No escucho el audio de mi FLV, cómo arreglar el sonido"
author: eldervaz
date: 2007-11-22
category: flash-basico
categoryName: "Flash Básico"
views: 47945
originalUrl: https://www.cristalab.com/tutoriales/no-escucho-el-audio-de-mi-flv-como-arreglar-el-sonido-c48951l/
---

Desde el 2004 que escribí [mi primer tutorial](https://www.cristalab.com/tutoriales/84/tutorial-de-flash-video-flv-para-flash) de vídeo en Flash, recibí muchos correos preguntando distintas cosas sobre su reproducción, manejo y la configuración de los FLV. Entre estos mensajes, había uno muy común, que siempre respondía por e-mails privados, pero creo que es conveniente ponerlo en un Tip para que todos los tengan en cuenta.  
  
Problema: **¿Por qué al convertir un vídeo a FLV, veo el vídeo más no escucho el audio?**  
  
Posibles soluciones:  

1.  ¿Encendiste los altavoces y subiste el volumen? (<-- siempre pasa)  
    
2.  ¿Verificaste que tu Ordenador emite ruido alguno?  
    
3.  ¿Diste al "check" al exportar a FLV para que lo haga con Audio?

  
Si pasaste este complicado test y aun así no lograste solucionar tu problema, intenta lo siguiente:  
  
El problema (y para variar) es con Windows, un archivo del Registro de Windows no está correctamente configurado, ¿por qué? Sabrá dios, pero la solución es muy fácil.  
  
Tienes que ir a **Inicio-> Ejecutar -> regedit** y se te abrirá esta ventana (ojo, si no sabes en que te metes, pide la ayuda de un profesional o estudiante de 1er ciclo de informática, esto es muy delicado. Cristalab no se hace responsable por lo que hagas, (igual nunca se hace responsable):  
  

![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg1.jpg)

  
  
Estando ahí abres la carpeta: **HKEY\_LOCAL\_MACHINE**  
  

![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg2.jpg)

  
  
Luego: **SOFTWARE**:  
  

![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg22.jpg)

  
  
Luego: **Microsoft**:  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg3.jpg)  

  
Luego: **Windows NT**:  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg4.jpg)

  
  
Luego: **CurrentVersion**.  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg66.jpg)

  
  
Para llegar finalmente a **Drivers32**.  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg5.jpg)

  
  
Ahí debería estar el siguiente registro: **wavemapper**.  
  
**Si no esta ahí,** ese es el problema por el cual no escuchas tus FLV al convertirlos en este ordenador. Así que en ese espacio das click derecho y agregas asi:  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg8.jpg)

  
  
Y así debería quedar, le pones de nombre: **wavemapper**.  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg6.jpg)

  
  
Luego le das doble Click y pones: **msacm32.drv**.  

  
![](https://www.cristalab.com/images/tips/flash/sonidoFLV/reg7.jpg)

  
  
Y ya esta listo, seria bueno que reinicies y vuelvas a convertir el vídeo ![;)](/foros/images/smiles/icon_wink.gif) ¡Suerte! ![^^](/foros/images/smiles/icon_miau.gif)