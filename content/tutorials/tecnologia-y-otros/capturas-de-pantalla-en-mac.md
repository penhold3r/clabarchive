---
title: "Capturas de pantalla en Mac"
author: antonionavajas
date: 2011-02-14
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 14528
originalUrl: https://www.cristalab.com/tutoriales/capturas-de-pantalla-en-mac-c95139l/
---

Me tomo un respiro en la realización del [curso de CSS3](http://foros.cristalab.com/curso-css3-t94905/) para dar un tip bastante útil para los diseñadores Mac-queros.  
  
Son diferentes formas de tomar capturas de pantalla en Mac OS Xy como modificar el formato de salida de la imagen.  
  

## Cómo tomar capturas de pantalla en Mac

  
Los usuarios de Macintosh tienen varios atajos de teclado para realizar capturas.  

*   Cmd+SHIFT+3. Hace una captura de **toda la pantalla**. La imagen se guarda en el escritorio, por defecto en formato PNG.  
    
*   Cmd+Ctrl+SHIFT+3. Realiza la captura de toda la pantalla pero no crea el archivo, sino que **lo guarda en el portapapeles**.  
    
*   Cmd+SHIFT+4. Nos permite hacer la captura de un sector que definamos con el cursor. La imagen se guarda en el escritorio en PNG por defecto.  
    
*   Cmd+Ctrl+SHIFT+4. Igual que el anterior, pero no genera archivo sino que la conserva en el portapapeles.  
    
    ![](http://l4c.me/uploads/crosshair-1-1297703206_full550.jpg)  
    Con los dos comandos anteriores nuestro cursor cambiará por este otro.
    
      
    
*   Cmd+SHIFT+4 y después Barra espaciadora. La imagen capturada será **una ventana o icono que seleccionemos**. Lo capturado se guarda por defecto como un archivo PNG en el Escritorio.  
    
*   Cmd+Ctrl+SHIFT+4 y después Barra espaciadora. Igual la opción anterior, pero la captura quedará en el Portapapeles.  
    
    ![](http://l4c.me/uploads/camara-1297703137_full550.jpg)  
    Con estos comandos nuestro cursor cambiará por esta cámara.
    

  
A diferencia de la función equivalente de PC, en la captura **nunca** aparece el cursor.  
  

## Cambia formato de salida

  
Es interesante controlar además el formato de salida de estas screenshots. Aunque existen diferentes programas que entre sus opciones permite realizar este cambio (véase [IceClean](http://www.macdentro.com/MacDentro/Home.html)) a continuación se muestra como modificarlo sin necesidad de instalar ninguna aplicación.  
  
Lo primero es abrir la Terminal de nuestro Mac. Podemos acceder a ella desde el menú del Finder en Ir>Utilidades como muestra la imagen siguiente:  
  

![](http://l4c.me/uploads/terminal-1297704491_full550.jpg)

  
Una vez iniciada escribiremos el siguiente comando:  

**Código :**

```
defaults write com.apple.screencapture type *****
```

  
En lugar de "\*\*\*\*\*" escribiremos el formato deseado de salida de los que podemos elegir:  

*   png - Portable Network Graphic  
    
*   pdf - Portable Document Format  
    
*   jpg - Joint Photographic Experts Group  
    
*   tif - Tagged Image File Format  
    
*   gif - Graphics Interchange Format  
    
*   pct - Macintosh QuickDraw Picture  
    
*   bmp - Microsoft Windows Bitmap  
    
*   sgi - Silicon Graphics  
    
*   tga - Truevision Targa  
    
*   jp2 - JPEG 2000