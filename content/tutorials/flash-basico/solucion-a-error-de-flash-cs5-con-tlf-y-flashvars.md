---
title: "Solución a error de Flash CS5 con TLF y Flashvars"
author: eldervaz
date: 2010-07-19
category: flash-basico
categoryName: "Flash Básico"
views: 39386
originalUrl: https://www.cristalab.com/tutoriales/solucion-a-error-de-flash-cs5-con-tlf-y-flashvars-c89450l/
---

Si estás trabajando con [Adobe](https://www.cristalab.com/tags/adobe/) [Flash](https://www.cristalab.com/tags/flash/) [CS5](https://www.cristalab.com/tags/cs5/) utilizando TLF, **[Text Layout Framework](https://www.cristalab.com/blog/el-nuevo-motor-de-texto-text-layout-framework-de-flash-cs5-c86609l/)** (puede suceder a veces usando la forma clásica) y, al mismo tiempo, intentando cargar variables mediante FlashVars es seguro que no podrás capturar estos datos, debido a un pequeño, pero significativo, **bug** al momento de hacer la precarga interna de TLF.  
  
¿Qué quiere decir? que pronto la gente de Adobe sacará un parche porque no se percataron de que el tiempo de carga de los textos TLF interfieren con las peticiones a los parámetros FlashVars.  
  
En Adobe Flash CS4 tu usabas esta linea de código:  

**Código :**

```
campo.text = loaderInfo.parameters.code;
```

Siendo **_code_** el parámetro enviado por medio de FlashVars.  

**  
ESTO EN FLASH CS5 y TLF NO FUNCIONA**

  
Para eso, tendrás que colocar el siguiente código:  

**Código :**

```
campo.text = parent.loaderInfo.parameters.code;
```

  
Si quisieras recorrer una serie de parámetros FlashVars, utiliza:  

**Código :**

```
var varName:String;

for (varName in parent.loaderInfo.parameters)
{
   campo.appendText(  "\n" + String(parent.loaderInfo.parameters[varName])   );
}
```

  
Recuerda que este código debe estar en el primer frame de tu archivo .FLA o en el constructor de tu clase principal, no puede estar después. Espero les sirva un poco, tardé en hacerlo funcionar así que creo que vale la pena la aclaración.  
**  
Nota: Es posible que si lees este tip y Adobe ya sacó el parche pueda o no funcionar el código. Lo actualizaré de ser el caso.**