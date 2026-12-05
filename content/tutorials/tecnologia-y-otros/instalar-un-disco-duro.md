---
title: "Instalar un disco duro"
author: unknown
date: 2009-08-08
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 45543
originalUrl: https://www.cristalab.com/tutoriales/instalar-un-disco-duro-c77194l/
---

Instalar un disco duro es muy sencillo, aunque si no lo has hecho nunca, puedes encontrarte con alguna dificultad.  
  
Existen 3 tipos de disco duro. Los SCSI, Serial ATA y los IDE, siendo los IDE los más comunes. Por eso, enseñaré cómo instalar uno de éstos últimos.  
  

## Precauciones que tomar:

  
Tanto las placas base (O motherboard) como los sistemas operativos tienen siempre un límite de capacidad de disco duro. Así que debemos asegurarnos cual es el límite del nuestro antes de comprar uno. Generalmente no tendremos problemas con discos duros menores de 137Gb, a menos que nuestra Motherboard sea demasiado antigua, pues en algunas máquinas mas viejas, no se soportan discos de más de 8Gb (aunque son las menos).  
  
Una vez que estamos seguros que nuestro equipo y nuestro sistema operativo soportan discos de ésa capacidad comenzaremos con la instalación.  
  

## Configuración del disco duro.

  
Todos los discos duros tienen unos pequeños "jumpers" en donde están las conexiones. Esto es para “decirle” a la máquina que es el IDE principal (los lectores ópticos como CD-ROM, DVD, grabadoras también se conectan por medio de las conexiones IDE, y en una sola conexión pueden conectarse 2 dispositivos).  
  
Cada disco duro tiene un diagrama en la etiqueta para saber cómo configurarlo, pero al ser nuestro disco duro principal lo configuraremos como “_master_” o maestro, y al resto se les suele denominar "_esclavos_". Cada disco tiene su propio diagrama, por lo que debemos verlo en cada disco que tengamos. Éste es sólo un ejemplo:  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro01.jpg)

  

## Instalación

  
Una vez configurado como **master** tendremos que instalarlo en el gabinete. Es de lo más sencillo, pues sólo lo atornillaremos en cualquier lugar que acomode, generalmente debajo del lector de disquetes:  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro02.jpg)

  
El cable que usaremos para conectar el disco duro a la Motherboard se llama **cable IDE**. Generalmente tiene 3 conectores, 2 a los extremos y uno central. Sin embargo no esta exactamente al centro y esto tiene una razón: El conector que está más alejado del centro se conectará a la motherboard y el del otro extremo al disco duro. El conector central podemos usarlo para un lector óptico o para otro disco duro que nos sirva de almacén de datos. Sólo que en ambos casos hay que configurar el dispositivo secundario como “Slave”, esclavo.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro03.gif)

  
Otro aspecto importante que notaremos es que uno de los cables está marcado (Generalmente de color rojo) Éste dato también nos servirá.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro04.jpg)

  
Tanto los discos duros como la placas madre tienen un corte central en el conector IDE. Sin embargo, no todos los cables IDE tienen una muesca necesaria para que coincida. Entonces, usaremos éste diagrama para referencia y así no conectarlo de forma invertida.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro05.jpg)

  
Primero lo conectaremos a la Motherboard. Todas las placas madre tienen 2 conectores IDE. Así que debemos instalarla en la principal. Para saber cual de los 2 es la principal, hay 2 formas:  
Leerte el manual de la motherboard, o verlo directamente en ésta. Generalmente viene marcado como “IDE 1,” “Pri IDE,” “Primary IDE” o similares.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro06.jpg)

  
Después lo conectaremos al disco duro. Usaremos el mismo principio que cuando lo conectamos a la motherboard usando la muesca central como referencia.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro07.jpg)

  
Por último, le conectaremos el cable que viene de la fuente del gabinete, ya que requiere de corriente para funcionar.  
No corremos riesgo de conectarlo al revés, porque el mismo conector no lo permite por la forma que tiene.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro08.jpg)

  

### Configuración:

  

Advertencia: En la BIOS radica un programa muy delicado, si no sabes que estás configurando, mejor no muevas nada.  

  
  
La BIOS es un pequeño programa que “sabe” qué tenemos instalado (RAM, Discos duros, dispositivos ópticos, procesador, etc.), y al instalarle un nuevo disco duro tenemos que “informarle” de qué es, aunque en la gran mayoría de las ocasiones los detecta automáticamente.  
Si en tu PC no te da problemas en el arranque es porque lo reconoció automáticamente. Sin embargo, si en tu caso no reconoce el disco duro, hay que configurarlo.  
  
Se accede a la BIOS pulsando teclas específicas durante el arranque, generalmente con la tecla “del” o “supr” pero en otras ocasiones F1, F2, Esc, o una combinación de teclas. Cada Pc es diferente. Sin embargo, en muchas ocasiones nos aparece una leyenda como “pulse F1 para entrar a la configuración” o algo así, aunque generalmente el mensaje viene en inglés.  
  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro09.jpg)

  
Una vez que accedemos a la BIOS entraremos al menú “Standart CMOS setup”, aunque también aparece como “MAIN”. Allí nos aseguraremos que reconozca el disco duro.  
En la gran mayoría de los casos ésto no es problema, pues lo debería reconocer automáticamente.  
  
Cuando entras al menú saldrá una lista de los 4 dispositivos IDE instalados en el sistema. Lo ideal es que en todos los casos aparezca como “AUTO” pues así los detectará automáticamente, aunque como dije, casi siempre los reconoce solo.  

Recordad: Debemos guardar los cambios antes de salir de la BIOS.  

  

![](https://www.cristalab.com/images/tips/stuff/disco-duro/disco-duro10.jpg)

  
  
Después que ya tenemos todo listo hay que particionar el disco duro, no importa si lo usaremos como almacén de datos o como disco duro principal. **siembre** debemos particionar. Cada sistema operativo tiene su forma de hacerlo, pero todas lo hacen desde un ambiente no gráfico. Por ejemplo Windows 98 y ME lo hacen desde MS-DOS y usando el comando FDISK. Windows 2000 y XP lo hacen automáticamente durante la instalación. Y Linux también lo hace automáticamente.  
  
Pero si nuestro disco es un almacén de datos, tenemos que **particionar antes** de que cargue el sistema. Es decir, tendremos que arrancar desde el disco de arranque de Windows (Sea CD o Disquete), particionar, reiniciar y por último formatear para poder usarlo (El formateo de un disco duro secundario sí se puede hacer desde Windows).  
  
Espero que ayude a quien necesite instalar un disco duro, sin necesidad de llevarlo a una tienda especifica o pedirle ayuda a algún experto.  
  
PD: Próximamente expondré como instalar un segundo disco duro, algo mas complicadillo...![^^](/foros/images/smiles/icon_miau.gif)