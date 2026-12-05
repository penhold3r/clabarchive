---
title: "Convertir fuentes TTF a EOT, WOFF y SVG para @font-face"
author: Mr. X-ecutor
date: 2011-10-30
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 117890
originalUrl: https://www.cristalab.com/tutoriales/convertir-fuentes-ttf-a-eot-woff-y-svg-para-font-face-c101716l/
---

En este tutorial veremos las aplicaciones que convierte las [fuentes](https://www.cristalab.com/tags/tipografia/) TTF a los formatos que necesitamos para aplicar con @font-face: EOT, WOFF y SVG.  
  
Estas opciones nos servirán como alternativa a **[font squirrel](http://www.fontsquirrel.com/)** cuando esta página se cae.  
  
  

## Caso 1: Convertir TTF a EOT, WOFF y SVG

  
  

  
*   **Convertir TTF a EOT:** [kirsle.net](http://www.kirsle.net/wizards/ttf2eot.cgi)  
      
    
    ![](https://www.cristalab.com/images/tutoriales/alternativa-ante-caida-de-font-squirrel/alternativa-ante-caida-de-font-squirrel01.jpg)
    
      
      
    Al dar enviar, te enviará a una página con un enlace a la fuente que has convertido.  
      
    
*   **Convertir TTF a WOFF** [oriontevent](http://orionevent.comxa.com/otf2woff.html)  
      
    
    ![](https://www.cristalab.com/images/tutoriales/alternativa-ante-caida-de-font-squirrel/alternativa-ante-caida-de-font-squirrel02.jpg)
    
      
      
    En la página se ve que puedes usar un OTF y obtener WOFF a partir de OTF pero también acepta TTF.  
      
    
*   Por último **para convertir TFF a SVG** bajaremos un programa hecho en java y que corre en línea de comandos llamado batik: [xmlgraphics](http://xmlgraphics.apache.org/batik/download.cgi)  
      
    
    ![](https://www.cristalab.com/images/tutoriales/alternativa-ante-caida-de-font-squirrel/alternativa-ante-caida-de-font-squirrel03.jpg)
    
      
      
    Antes que nada, requisito previo para esto es tener el java jre, eliges esta distribución, la descargas y ahora dirás, cómo rayos lo hago operar?. Bueno, primero pones tu fuente TTF en la carpeta raíz del batik, vas a la consola de línea de comandos y digitas esto:  
      
    
    ![](https://www.cristalab.com/images/tutoriales/alternativa-ante-caida-de-font-squirrel/alternativa-ante-caida-de-font-squirrel04.jpg)
    
      
      
    Donde llamas a la aplicación java (batik-ttf2svg.jar), el -id es el nombre interno que te exige esté presente en el @font-face a la hora de declararlo, -o es el output, el archivo de salida en .svg y -testcard es con propósitos de testeo.  
      
    Das enter y ahí lo tienes, en la misma carpeta donde pusiste el TTF en formato SVG.  
    

  
  

## Caso 2: Convertir OTF o PFB a TTF

  
  

  
*   Toma tu archivo y ve a [Free Font Converter](http://www.freefontconverter.com/) y ahí tienes para transformar de cualquier tipo de fuente ahi existente a TTF.  
      
    
*   Una vez con tu TTF procede a lo que has visto en el Caso 1.  
    

  
  
Bueno espero que les haya servido de ayuda, ya que a mí esto me salvó un montón de veces cuando el font squirrel estaba caído.  
  
Sólo resta decir que fue un gusto haber conocido en persona a Freddier que vino a Perú a darnos una gran cátedra de [html5](https://www.cristalab.com/tags/html5/) realmente fueron dos días en los cuales he aprendido quizás más de lo que he recorrido en muchos años ![:)](/foros/images/smiles/icon_happy.gif) .  
  
Un saludo a todos!!!!  
Oliver desde Perú