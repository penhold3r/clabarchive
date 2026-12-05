---
title: "Personalizar la barra de Marcadores de FireFox con Stylish"
author: M@U
date: 2008-11-02
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 57707
originalUrl: https://www.cristalab.com/tutoriales/personalizar-la-barra-de-marcadores-de-firefox-con-stylish-c63550l/
---

En este **[Tip](https://www.cristalab.com/tips/)** mostrare como manejar algunos aspectos de **[Firefox](https://www.cristalab.com/tags/firefox/)** para ajustarlo a las necesidades de cada usuario (que en este caso, fueron mías; el numero máximo de _BookMarks/Marcadores_ que hay visibles bajo la barra de Direcciones)...

**La mano de la sabiduría :**

Hey ! Pero a diferencia de los muchos _artículos_ que puedes encontrar con ayuda de **[Google](https://www.google.com)**, he aquí una alternativa diferente para editar este navegador y hacerlo sin involucrarse con los archivos fuente, a través de **[Stylish](https://addons.mozilla.org/es-ES/firefox/addon/2108)**.

  
  
Bagando por los **[foros de Stylish](http://userstyles.org/stylish/)** (**[addOn para FireFox](https://addons.mozilla.org/es-ES/firefox/)**), me encontré con un simple pero singular Estilo para lograr que los Tabs de Firefox estuviesen centrados a lo largo de la ventana, y aunque este detalle no tiene relevancia en este **[Tip](https://www.cristalab.com/tips/)**, me intrigo el hecho de que **[Stylish](https://addons.mozilla.org/es-ES/firefox/addon/2108)** no solo es capaz de modificar las cascadas de estilos en un sitio web normal, sino también la apariencia del navegador propiamente dicho. Pero ¿por que?  

*   **NOTA:** Si llegaste aquí por indexación buscando el script que acabo de mencionar, PTJ esta aquí:
    
    **Código :**
    
    ```
    @-moz-document url(chrome://browser/content/browser.xul){.tabbrowser-tabs .scrollbox-innerbox{-moz-box-pack:center !important;}}
    ```
    

  
  
Luego, volviendo al tema, investigando en los **[foros de soporte de FireFox](http://support.mozilla.com/es/kb/Support+Website+Forums)**, descubrí que el diseño esta nutrido por simple **[Javascript](https://www.cristalab.com/tags/javascript/)** y un poco de **[CSS](https://www.cristalab.com/tags/css/)**. _Yay !_ Así es como esto comenzó !  
  
Básicamente habran dos maneras de hacerlo:  

## 1.- Old School: Edición manual

Normalmente podrás encontrar artículos donde describen como personalizar los mismos aspectos de FireFox a través de la localización del archivo _userChrome.css_. Recopile su ubicación dentro de cada SO:

**Código :**

```
//- Windows UE
C:\Documents and Settings\usuario\Datos de programa\Mozilla\Firefox\Profiles\xs1sadub.default\chrome
//- Windows XP/2000
C:\Documents and Settings\usuario\Application Data\Mozilla\Firefox\Profiles\ .default\
//- Windows Vista
C:\users\usuario\AppData\Roaming\Mozilla\Firefox\Profiles\ .default\
//- Linux
~/.mozilla/firefox/ .default/
//- Mac OS X
~/Library/Application Support/Firefox/Profiles/ .default/
```

*   **NOTA:** En Windows debes poner en lugar de _usuario_, el nombre de la cuenta de usuario donde has instalado FireFox

Después solamente es cuestión de editarlo un poco lo cual podrás lograr de una manera sencilla bajando **[Chrome Edit 0.1.1.1](https://addons.mozilla.org/es-ES/firefox/addon/17)**, pero, aun así existen mejores métodos sin tener que entrañarse en los archivos fuente que provee FireFox. Finalmente reiniciar FireFox y ver si todo quedo bien. Si no, comenzar de nuevo y buscar el error.  
  

## 2.- Stylish: Adaptándolo a nuestro uso

1.  Primero deberás bajar e instalar **[Stylish](https://addons.mozilla.org/es-ES/firefox/addon/2108)**. Recuerda que es un addOn como cualquier otro, así es que su instalación no tiene mayor complicación.  
    
2.  Luego, una vez terminado el paso anterior, nos dirigimos al fondo de nuestra barra de estado, y daremos click sobre el nuevo icono de Stylish, para luego entrar en "_administrar estilos_".  
      
    
    ![](https://www.cristalab.com/images/tips/firefox/marcadoresStylish/marcadoresStylish01.jpg)
    
      
      
    
3.  Luego, debes vamos sobre el icono que dice _Escribir_ y aparecerá una ventana donde colocaremos los Estilos de CSS a emplear:  
      
    
    ![](https://www.cristalab.com/images/tips/firefox/marcadoresStylish/marcadoresStylish02.jpg)
    
      
      
    
4.  Ahora solo es cuestión de manejarnos como si fuese cualquier otro Estilo, conociendo claro esta, algunos de los _valores_ que maneja FireFox, y para que estos tengan efecto debes iniciar con la llamada del objetivo al que apuntaremos Stylish. En este caso el mismo FireFox:  
    
    **Código :**
    
    ```
    @-moz-document url(chrome://browser/content/browser.xul){/* ... */}
    ```
    
    *   **NOTA:** Si tratas de abrir la dirección _chrome://browser/content/browser.xul_ podrás ver como es nada menos que la barra de direcciones, de menú y demás de FireFox.
    
      
    
5.  Finalmente añadir lo que necesitas tal y como si se tratara de una pagina normal, teniendo en cuenta claro esta como ya mencione, los elementos a manejar. **[He aquí algunos](http://www.mozilla.org/unix/customizing.html)** de la lista que se encuentra en la pagina de Mozilla.  
      
    
    Por ejemplo, como insinué al principio, tengo muchos BookMarks a pesar de que hago limpieza constantemente. Y cuando busco alguno en especifico odio tener que llegar hasta el menú desplegable a la derecha de la pantalla. Asi es que solo fue cuestion de tomar un script para FF2:
    
    **Código :**
    
    ```
    #bookmarks-ptf {display: block !important;}
    #bookmarks-ptf toolbarseparator {display: inline !important;}
    #PersonalToolbar {display: none;}
    #navigator-toolbox:hover > #PersonalToolbar {display: -moz-box;}
    ```
    
      
    Y adaptarlo basándome en las referencias de FireFox, y lograrlo en FF3:
    
    **Código :**
    
    ```
    /* Mostrar todos los elementos del los BookMarks dentro de un scroll horizontal */
    #bookmarksBarContent {display:block !important;}
    #bookmarksBarContent toolbarseparator {display:none !important;}
    #bookmarksBarContent .bookmark-item {visibility: visible !important;}
    .places-toolbar-items {overflow-y:auto !important; height: 40px !important;}
    /* Aparecer y desaparecer los BookMarks con el mouse. Estado :hover */
    #PersonalToolbar {display: none;}
    #navigator-toolbox:hover > #PersonalToolbar {display: -moz-box;}
    ```
    
    [![](https://www.cristalab.com/images/tips/firefox/marcadoresStylish/marcadoresStylish03.jpg)](http://mau.cristalab.com/Tips/FireFox/FullExample.jpg)  
    Da **click** sobre la imagen, para ver el resultado completo
    
      
    Listo ! Ahora veras como tu barra de Marcadores ha desaparecido, pero al pasar el cursor sobre su antiguo espacio esta aparecerá con un scroll horizontal para llegar a todos los elementos sin tener que desplegar el antiguo menú. Enjoy !

  

[![](https://www.cristalab.com/images/tips/firefox/marcadoresStylish/marcadoresStylish04.jpg)](http://mau.cristalab.com/Tips/FireFox/FullSample.jpg)  
Da **click** sobre la imagen, para ver _otro_ posible resultado completo

  
  

## Old School Vs Stylish

*   ### Buscar, Abrir y Editar nuestros trabajos:
    
    *   Aunque tengo en mente que acceder hasta la carpeta de FireFox se vera mucho mas _Cool_ enfrente de tus amigos, y te hará sentir como todo un programador de _Mozilla Labs_. Hay que tener en cuenta que puedes mandar todo al c@rajo por un error.  
        
    *   En cambio al usar a Stylish solo debes dar click en el icono en la barra de estado, ademas de que como intermediario si fracasas en algo, el mismo complemento te lo alertara. O bien, si el resultado no te agrada, solo desactivas el script y el cambio sera al instante.
*   ### Probar y Revisar todos nuestros experimentos:
    
    *   Para ver los resultados de cada camio que hagas, de la manera manual debes guardar el nuevo archivo CSS, cerrar/reiniciar FireFox, e intentar abrirlo. Esto se vuelve engorroso.  
        
    *   Pero con Stylish basta con seleccionar vista previa y veras tu resultado.
*   ### Restablecer a la normalidad la apariencia FireFox:
    
    *   Si estas trabajando directamente con los archivos fuente y quieres restablecerlos como al principio, deberás buscar y eliminar todos los cambios. O bien haber creado un respaldo del archivo original.  
        
    *   Si utilizaste Stylish, bastara con desactivar el Estilo que creaste.