---
title: "Instalar Flex Builder 3 en Linux con procesador AMD 64 bits"
author: Kemmotar
date: 2008-07-28
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 13754
originalUrl: https://www.cristalab.com/tutoriales/instalar-flex-builder-3-en-linux-con-procesador-amd-64-bits-c59180l/
---

Hace poco me paso que tuve que instalar el [Flex Builder 3](https://www.google.es/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Fwww.adobe.com%2Fes%2Fproducts%2Fflex%2Fflexbuilder%2F&ei=OzCXSNzJFIim1wb0mq3wBA&usg=AFQjCNFbEx9MugkwYMpWeqHtJcw2yW4Z1w&sig2=C31AokiX5CptAYowKopOYw) en la maquina de mi Oficina, pero resulta que es una AMD64 con un [Gentoo Linux](https://www.google.es/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Fwww.gentoo.org%2F&ei=UzCXSJLIHZyS1wbJpeTvBA&usg=AFQjCNGdqX8r5BzAzibUFyqAeJXMpygQYA&sig2=MU-6y_5qSt3zkpmcO-_qIQ). El problema era que el [eclipse](https://www.google.es/url?sa=t&ct=res&cd=1&url=http%3A%2F%2Fwww.eclipse.org%2F&ei=azCXSMS7PIiO1waFlt3wBA&usg=AFQjCNFLDQCqoSDxwm1phYDfj2aJnL2dPA&sig2=_2A5c4SN3z6i3ShoEthWpw) que tenia era obviamente de 64 bits por lo cual el instalador de Flex Builder 3 se rehusaba contra todo a instalarse.....pero como yo soy mas terco logre hacerlo funcionar, como lo hice..... bueno busque un montón en google y no encontré nada que me ayude realmente, así que comencé a probar cosas a ver que pasaba......  
  
Lo primero que note es que la VM de JAVA debería ser también de 64 bits pero no había forma de decirle al sistema (por medio de su manejador de paquetes - emerge) que instalara esta versión. Así que decidí [bajarme del bin de 32-bits de Sun](https://cds.sun.com/is-bin/INTERSHOP.enfinity/WFS/CDS-CDS_Developer-Site/en_US/-/USD/ViewProductDetail-Start?ProductRef=jdk-6u7-oth-JPR@CDS-CDS_Developer)  
  
Si no les funciona comiencen por [descargar el JDK 6](http://java.sun.com/javase/downloads/index.jsp)  
  
Luego que bajo lo puse en una carpeta separada y lo ejecute desde ahi, con lo que obtuve una instalación de JAVA 32-bits aislada en la carpeta jdk1.6.0\_07/....  
  
Lo siguiente era [conseguir el Eclipse Europa de 32-bits](http://www.eclipse.org/downloads/download.php?file=/technology/epp/downloads/release/europa/winter/eclipse-java-europa-winter-linux-gtk.tar.gz) (debía ser Europa ya que es sobre el que corre el Flex Builder).  
  
Este fue de los mas difíciles de encontrar.  
  
Simplemente se descomprime.  
  
Una vez descomprimido cambien el path de la session donde me encontraba para que busque el java en esa carpeta aislada en lugar de la carpeta del sistema, en gentoo es algo como  
  

**Código :**

```
export PATH = "/path/to/32/bits/java/bin:$PATH"
```

  
  
Y luego inicie el eclipse desde la misma session  
  

**Código :**

```
./eclipse
```

  
  
Simplemente que corra una vez y de ahi lo cerré.  
  
Finalmente desde la misma sesión ejecute el instalador del FLEX Builder 3 y le indique que la carpeta del Eclipse de 32 bits y voila instalado, se quejo del que el kernel era de 64 bits y que no pudo instalar el Flash Player Developer.... pero eso se puede hacer luego....  
  
Listo el Flex Builder 3 esta corriendo sobre AMD64, para evitarme el tener que modificar el path cada vez cree un archivo donde puse la linea de export y la de ejecución del eclipse (con su respectivo #!/bin/bash al inicio) le di permisos de ejecución y hasta le hice un acceso directo desde el escritorio.  
  
Espero que esto les sirva de ayuda a quienes han intentado hacer esto sin éxito.  
  
Cualquier duda pueden preguntar y tratare de ayudarlos.  
  
Un Saludo  
  
Kemmotar.