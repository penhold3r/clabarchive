---
title: "Cómo utilizar el comando chown en Linux"
author: psycho-vnz
date: 2008-04-04
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 276018
originalUrl: https://www.cristalab.com/tutoriales/como-utilizar-el-comando-chown-en-linux-c54510l/
---

Aprende más en el [Curso de Linux](https://platzi.com/cursos/linux/) y vuelvete un administrador de servidores profesional.  
  
En este [tip](https://www.cristalab.com/tips/) tengo la intención de explicar como funciona el **comando chown** en [Linux](https://www.cristalab.com/tips/tags/linux) y hacer unos pequeños ejemplos.  
  
El **comando chown** te permite modificar a los usuarios o grupos dueños de un archivo o carpeta en el sistema de archivos.  
  
Algunas de las formas de utilizar el **comando chown** son las siguientes:  

  
*   chown usuario archivo o carpeta.  
    
*   chown -R usuario archivo o carpeta.  
    
*   chown usuario \*  
    

  
El primer ejemplo nos muestra que el nombre que coloquemos en donde dice **"usuario"** será el nuevo propietario del archivo o carpeta especificada.  
  
El segundo ejemplo hace lo mismo que el primero a diferencia que afecta a todos los archivos y carpetas dentro de la carpeta indicada.  
  
El tercer ejemplo cambia el dueño de todos los archivos y carpetas en donde se ejecute el comando.  
  
**Ejemplo:**  
chown -R psycho fotos/  
  
**chown:** Comando Linux para modificar a los usuarios y grupos dueños de alguna carpeta o archivo.  
**\-R:** indica que los cambios se le deben de aplicar tanto a la carpeta especificada como a los archivos y subcarpetas.  
**psycho:** nuevo propietario del archivo o carpeta.  
**fotos/:** carpeta a la cual se le van a aplicar los cambios  
  
También se pueden modificar los grupos asociados a dichos archivos o carpetas de la siguiente manera:  
  
**Ejemplo:**  
chown -R psycho.familia fotos/  
  
Como ven es igual al primer ejemplo a diferencia que aparece “**.familia**” luego del nombre de usuario, esto indica que ahora el grupo asociado al archivo o carpeta es familia.  
  
No soy muy bueno en Linux así que cualquier corrección o sugerencia son bienvenidos ![^^](/foros/images/smiles/icon_miau.gif)