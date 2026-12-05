---
title: "Acceso rápido para visualizar código en el navegador en Sublime Text 2"
author: unknown
date: 2012-08-21
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 84188
originalUrl: https://www.cristalab.com/tutoriales/acceso-rapido-para-visualizar-codigo-en-el-navegador-en-sublime-text-2-c107511l/
---

Sublime Text 2 aún no tiene integrada una tecla de acceso rápido para ejecutar el código directamente en el [browser](https://www.cristalab.com/tags/browsers/), lo más cercano a esto es: **click derecho en el código fuente > Open in browser**, lo cual me parece un poco tedioso ya que como programadores siempre buscamos la manera más rápida de ejecutar el código.  
  
Integrándome nuevamente en el mundo de la [programación](https://www.cristalab.com/tags/programacion/) decidí utilizar [Sublime Text 2](http://www.sublimetext.com/), sugerido por [@freddier](https://twitter.com/freddier) en [mejorando.la](http://www.mejorando.la) y es así como solucioné el acceso rápido para visualizar el código.  
  

## Cómo hacer la tecla de acceso rápido en Sublime Text 2

  
Vamos a Tools > New Plugin  

![](http://l4c.me/fullsize/sublime-text-2-1-1345577594.jpg)

  
  
Borrar el código que aparece y pegar el siguiente:  

**Código :**

```
import sublime, sublime_plugin
import webbrowser

class OpenBrowserCommand(sublime_plugin.TextCommand):
   def run(self,edit):
      url = self.view.file_name()
      webbrowser.open_new(url)
```

  
Guardar con el siguiente nombre: open\_browser  

![](http://l4c.me/fullsize/sublime-text-2-2-1345578030.jpg)

  
  
Vamos a Preferences > Key Bindings – User  

![](http://l4c.me/fullsize/sublime-text-2-3-1345578105.jpg)

  
  
Pegamos el siguiente código dentro de los corchetes:  

**Código :**

```
{ "keys": ["alt+6"], "command": "open_browser" }
```

  

![](http://l4c.me/fullsize/sublime-text-2-4-1345578176.jpg)

  
  
En este caso **“alt+6”** será la tecla de acceso rápido para ejecutar nuestros códigos en el explorador por defecto. Guardar y cerrar el documento.  
  
Listo, ahora sólo nos queda probar el funcionamiento de la tecla de acceso rápido desde cualquier documento en el que estemos trabajando en Sublime Text 2.  
  
Saludos!