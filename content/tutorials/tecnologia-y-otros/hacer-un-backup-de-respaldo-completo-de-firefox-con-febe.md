---
title: "Hacer un backup de respaldo completo de Firefox con FEBE"
author: Zah
date: 2007-01-12
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 30078
originalUrl: https://www.cristalab.com/tutoriales/hacer-un-backup-de-respaldo-completo-de-firefox-con-febe-c33475l/
---

Hace tiempo hablamos de muchas [extensiones de Firefox](https://www.cristalab.com/tips/21462/las-mejores-extensiones-y-temas-de-firefox), y también se trató el tema de los backups.  
  
Por mi parte, encontré una extensión que me resulta extremadamente útil cuando tengo que formatear el disco y funciona tanto en Linux como en Windows:  
[Firefox Extension Backup Extension](http://customsoftwareconsult.com/extensions/febe/febeFAQ.html) tiene opciones para guardar individualmente todas las partes de Firefox que se me ocurren, aunque sin duda lo más útil es la opción para hacer un backup del perfil completo.  
  
Al instalar la extensión, lo primero que hemos de hacer es ir a _Herramientas > FEBE > FEBE-Opciones_, seleccionar las opciones que queramos respaldar (o seleccionar Respaldar perfil completo, a la derecha) y en el menú Carpeta seleccionar la carpeta donde deseamos que se guarde el backup (sin esto no funcionará). Después, _Herramientas > FEBE > Realizar copia de Seguridad_. Eso nos generará un informe sobre lo que se ha respaldado en una nueva pestaña.  
  
Realizar la copia del perfil completo tiene la ventaja de que después de formatear el disco, al restaurar el perfil tengo a Firefox funcionando casi igual que antes, lo único que tengo que tocar es [el motor de Wikipedia](https://www.cristalab.com/tips/30203/tips-para-mejorar-el-funcionamiento-de-firefox-2.0), y además es bastante útil subirlo a algún sitio y aplicarlo en cualquier pc que vaya a usar, aunque hay que tener cuidado con eso porque la información privada (como las contraseñas!) también estará disponible.  
Las desventajas son que al seleccionar la opción de recuperar el perfil, pregunta en qué perfil lo quieres recuperar y no permite seleccionar el único que hay. La solución menos engorrosa que he encontrado ha sido ir a la carpeta de los perfiles, en Windows:  

_C:\\Documents and Settings\\<USUARIO>\\Datos de programa\\Mozilla\\Firefox\\Profiles_

Crear una carpeta con cualquier nombre, decir que quiero aplicar el perfil en esa carpeta y una vez hecho copiar todo el contenido de la nueva carpeta creada a la otra que ya estaba allí.  
  
Además obviamente habrá que tener instalada la extensión para poder recuperar los archivos ![:P](/foros/images/smiles/icon_razz.gif)