---
title: "Bloquear el acceso a carpetas en Windows XP"
author: unknown
date: 2007-07-25
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 178950
originalUrl: https://www.cristalab.com/tutoriales/bloquear-el-acceso-a-carpetas-en-windows-xp-c43047l/
---

Algunas veces tenemos la necesidad de asegurarnos de que **el contenido de nuestras carpetas no sea visualizado o modificado**.  
  
Windows XP como tal, no ofrece una posibilidad de proteger nuestras carpetas, pero en este [tip](https://www.cristalab.com/tips) aprenderemos una sencilla forma.  
  
Lo que haremos será crear dos **archivos [.bat](https://es.wikipedia.org/wiki/Batch)**, uno para **bloquear la carpeta** y otro para **desbloquearla**.  
  
Abrimos el Bloc de Notas y escribimos lo siguiente:  

**Código :**

```
ren carpetaABloquear "Panel de Control".{21EC2020-3AEA-1069-A2DD-08002B30309D}
```

  
  
Guardamos el archivo como **Lock.bat**.  
Esto hará que la carpeta cambie de nombre a "Panel de Control" y que al tratar de abrirla, nos abra, como dice el nombre, el panel de control.  
  
Para desbloquearlo:  

**Código :**

```
ren "Panel de Control".{21EC2020-3AEA-1069-A2DD-08002B30309D} carpetaQueSeBloqueo
```

  
  
Guardamos como **Unlock.bat**.  
  
Ahora cuando la queramos bloquear sólo abrimos el archivo Lock.bat y para desbloquearla abrimos Unlock.bat.  
  
Como ven la forma es muy fácil, pero **no es 100% segura**, ya que un usuario avanzado podría averiguar la forma de acceder, aún así, es una buena opción.