---
title: "FTP desde consola de linux (Lftp)"
author: Pedro
date: 2006-09-08
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 106911
originalUrl: https://www.cristalab.com/tutoriales/ftp-desde-consola-de-linux-lftp-c28355l/
---

La mejor experiencia en [linux](https://www.cristalab.com/foros/viewforum.php?f=18), había sido con el [gFTP](http://gftp.seul.org/); sin embargo, cuando estoy manejando archivos muy grandes o directorios con muchos archivos, simplemente se cierra y desaparece; lo que ocasiona retrasos.  
  
Hace unos días, mientras [DrakeDalfa](https://drakedalfa.blogspot.com/) vagaba por la vida ![:D](/foros/images/smiles/icon_sunrise.gif) le pregunté qué programa prefería él para transferencia de archivos por [FTP](https://es.wikipedia.org/wiki/FTP) y -obviamente- me recomendó lo que yo ya usaba: [gFTP](http://gftp.seul.org/screenshots.html). Procedí a contarle mi problema (como quien va donde su médico de cabecera) y me dió una de las mejores recetas: [lftp](http://www.linuxcommand.org/man_pages/lftp1.html).  
  
Ahora, disfruto más mi experiencia en [Ubuntu Linux](http://xtandard.com/?s=ubuntu) (aunque [DD](https://drakedalfa.blogspot.com/) dice que soy un pecador por ello) porque desde [consola (o terminal](http://todolinux.com/webs/todolinuxphp/htm/consola/consola_linux.php), como prefieras decirle) puedo transferir mis archivos desde y hacia los servidores remotos.  
  
Por ahora me he limitado a las _tareas básicas_ de a diario:  

*   Subir archivos
*   Bajar archivos
*   Bajar directorios completos

  
  
Aún no he borrado nada en remoto, pero entiendo que "_rm_" servirá...  
  
**¿Cómo lo hago?** Pues así:  
  
Me conecto:

**Código :**

```
lftp -u usuario dominio.com
```

En este punto, me pide la contraseña; la escribo y me conecta al servidor remoto. Si no sé exactamente dónde me ubica, pues listo el contenido con "_ls_".  
  
Una vez que sé dónde estoy (en mi caso, los servidores me ubican en la raíz), me coloco en la carpeta pública:

**Código :**

```
cd public_html/
```

Si necesitara entrar al directorio de imágenes por ejemplo, escribiría esto:

**Código :**

```
cd public_html/imagenes/
```

  
  
Una vez que estoy en el directorio de imagenes, pues me ubico en ese mismo directorio, pero en local (lo hago con "_lcd_". Para remoto, como viste, lo hago con "_cd_"):

**Código :**

```
lcd public_html/proyecto/imagenes/
```

Para retroceder al nivel anterior, lo hago con -

**Código :**

```
cd -
```

o

**Código :**

```
lcd -
```

  
  
Ahora estoy en remoto y local, en el directorio "imagenes".  
  
Si quiero subir el archivo "logotipo.png", pues escribo el comando

**Código :**

```
mput logotipo.png
```

y listo! lo sube de inmediato.  
Si lo que necesito es subir TODO el contenido de la carpeta "imagenes", pues escribo:

**Código :**

```
mput *
```

  
  
En el caso de bajada de archivos, pues lógicamente usaremos "_mget_".  
  
Si lo que necesito es bajarme el directorio completo (hablo de imagenes), pues lo hago con "mirror":

**Código :**

```
mirror -v imagenes
```

inmediatamente bajará TODO el contenido de la carpeta imagenes, incluyendo la carpeta misma (no olvides ubicarte en local donde lo deseas, sino, lo hará donde esté apuntado (por default, en home)).  
  
Para hacerlo a la inversa (o sea, copiar un directorio local al servidor remoto), en vez de "_\-v_" usas "_\-R_".  
  
Básicamente es lo que se necesita a diario. Obviamente hay MÁS comandos. Al menos por ahora NO he necesitado más, pero es probable que en algún momento necesite más.  
  
Si necesitas algo de asesoría, pues te recomiendo visites el [foro de linux de Cristalab](https://www.cristalab.com/foros/viewforum.php?f=18).  
  
Ojalá esto sirva a alguien más... así como me ha servido a mí.  
  
_Originalmente posteé este tema en [mi blog](http://xtandard.com/2006/09/07/ftp-desde-consola-de-linux-lftp/), pero me pareció que en Cristalab servirá a más personas, así que aquí te lo dejo:_