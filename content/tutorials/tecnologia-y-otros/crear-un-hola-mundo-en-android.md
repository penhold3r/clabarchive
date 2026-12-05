---
title: "Crear un Hola Mundo en Android"
author: unknown
date: 2009-08-03
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 80627
originalUrl: https://www.cristalab.com/tutoriales/crear-un-hola-mundo-en-android-c76946l/
---

En este [tip](https://www.cristalab.com/tips/) vamos a crear un hola mundo en [android](https://www.android.com/). Para ello necesitaremos tener instaldos [eclipse](http://www.eclipse.org/downloads/) y luego el [plugin](https://developer.android.com/sdk/1.5_r3/installing.html) de android. En esta última página explican paso a paso como configurar el eclipse con el plugin de android así que no me entretendré en ese tema.  
  
Crearemos un nuevo proyecto android y luego rellenaremos los campos nombre del proyecto, nombre de la aplicación, package name y escogeremos que es para la versión 1.5 de android.  
  

![](https://www.cristalab.com/images/tips/android/hola-mundo/hola-mundo01.jpg)

  
  
Por defecto nos creará varios archivos, pero el que nos importa es el que está dentro de src/cristalab.com. Al abrirlo veremos que tenemos el siguiente código:  

**Código :**

```
package cristalab.com;

import android.app.Activity;
import android.os.Bundle;

public class HolaCristalab extends Activity {
/** Called when the activity is first created. */
@Override
public void onCreate(Bundle savedInstanceState) {
super.onCreate(savedInstanceState);
setContentView(R.layout.main);
}
}
```

  
  
Ahora simplemente debemos cambiar unas líneas de código. Sustituimos la línea setContentView... por  

**Código :**

```
TextView tv = new TextView(this);
tv.setText("Hola Cristalab!!");
setContentView(tv);
```

  
  
Con esto creamos un campo de texto y lo inicializamos con el texto "Hola Cristalab" y luego hacemos que aparezca por pantalla. Veremos que eclipse nos dice que nos falta importar una clase, para ello usamos la ayuda de eclipse y apretamos Ctrl+Shift+o y nos añadirá" import android.widget.TextView;"  
Por lo que el código final será:  

**Código :**

```
package cristalab.com;

import android.app.Activity;
import android.os.Bundle;
import android.widget.TextView;

public class HolaCristalab extends Activity {
/** Called when the activity is first created. */
@Override
public void onCreate(Bundle savedInstanceState) {
super.onCreate(savedInstanceState);
TextView tv = new TextView(this);
tv.setText("Hola Cristalab!!");
setContentView(tv);
}
}
```

  
  
Ya tenemos lista nuestra primera aplicación en android. Para ejecutarla en el emulador simplemente elegimos el menú Run->Run->Android Application. Con esto nos saltará el emulador:  
  

![](https://www.cristalab.com/images/tips/android/hola-mundo/hola-mundo02.jpg)

  
  
Como podéis ver, es muy simple crear un hola mundo, así que más adelante iremos mostrando más ejemplos en android.