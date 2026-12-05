---
title: "Instalar KDE en Ubuntu"
author: Jorgelig
date: 2007-02-27
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 108304
originalUrl: https://www.cristalab.com/tutoriales/instalar-kde-en-ubuntu-c35543l/
---

1\. Abrimos synaptic y actualizamos.  
2\. Buscamos y marcamos para instalar los paquetes:  
"kubuntu-desktop", "kde-i18n-es", "language-pack-kde-es". Hasta este punto aun no instalamos nada, solo los tenemos marcados para instalar; si ya instalaste........... muy mal, nadie dijo que instalaras ![XD](/foros/images/smiles/icon_lol.gif)  
3\. Buscamos y **desmarcamos** "kubuntu-artwork-usplash", esto es para que no cambie el splash que tenemos por defecto (Ubuntu) y nos lo cambie por Kubuntu.  
4\. Ahora si le damos aplicar, te recomiendo irte a cenar algo porque va a tardar ![XD](/foros/images/smiles/icon_lol.gif)  
5\. Después de que instale los paquetes ahora si ya podemos reiniciar, para acceder a KDE simplemente lo tenemos que elegir en las opciones del login.  
  

Nota: Si alguno se le paso desmarcar el splash; pueden arreglarlo así:

  
1\. Desinstalamos el splash  
Salu2

**Código :**

```
sudo apt-get --purge usplash
```

  
2\. Instalamos de nuevo el splash correcto:  

**Código :**

```
sudo apt-get install usplash
```

  
3\. Reiniciamos y listo.