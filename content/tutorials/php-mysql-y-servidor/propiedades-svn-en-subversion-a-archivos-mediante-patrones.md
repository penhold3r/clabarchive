---
title: "Propiedades svn en subversion a archivos mediante patrones"
author: Zah
date: 2007-09-11
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 16682
originalUrl: https://www.cristalab.com/tutoriales/propiedades-svn-en-subversion-a-archivos-mediante-patrones-c45419l/
---

**[Subversion](http://subversion.tigris.org/)** es un sistema para el manejo de las versiones de los archivos, que permite, entre otras cosas que varias personas puedan trabajar a distancia en un mismo proyecto (de [Flex](https://www.cristalab.com/tips/tags/flex), [por ejemplo](https://www.cristalab.com/tips/37444/integrar-flex-builder-2-con-subversion)), o poder realizar muchos cambios en un archivo, pudiendo volver siempre a la versión anterior. Para manejar Subversion existen numerosos clientes (como una extensión de Ecplise, que pueden aprender a instalar en [este](https://www.cristalab.com/tips/37444/integrar-flex-builder-2-con-subversion) [tip](https://www.cristalab.com/tips/) de [Dano](http://www.danonino.org/)) de los que quizá el más extendido y mejor integrado con Windows es **[TortoiseSVN](http://tortoisesvn.tigris.org/)**.  
  
Pero si lo montamos sobre un servidor [Apache](http://httpd.apache.org/), Subversion (o svn) puede convertirse en un potente contenedor de nuestros proyectos web en desarrollo, ya que podremos usar svn para subir al servidor los archivos, y cualquier navegador para verlos. Sin embargo, para que los archivos se visualicen, tenemos que aplicarles la propiedad **svn:mime-type** (lo que sería el header correspondiente), ya que de otra manera, el navegador no sabe como interpretar el archivo, y mostraría el texto plano, o forzaría a descargar el archivo. Y claro, eso es algo que no nos interesa por ejemplo en los archivos html, cuyo mime-type debería ser _"text/html"_, para que el navegador nos muestre la página con sus colores y estilos y no el código fuente. Ocurre que tengo a cierto individuo en mis contactos que a cada rato me pregunta como se hace esto para un archivo. Yo le respondo que busque donde ponga algo parecido a _Properties_ en su cliente de svn, y allí añada _svn:mime-type_, con el valor _text/html_.  
  
Pensé que tenía que haber una manera más efectiva de hacer esto que de archivo en archivo, y buscando en la documentación de Subversion encontré que existe un archivo de configuración (parecido al httpd.conf de Apache o a php.ini), que en una instalación de Subversion sobre Windows XP debería estar en esta ruta:  
  
_C:\\Documents and Settings\\<USUARIO>\\Datos de programa\\Subversion\\config_  
  
De todas formas, con TortoiseSVN, pueden encontrarlo en el menú _Settings_, haciendo click en el botón _Edit_ de donde pone _Subversion configuration file_.  
  
Allí podemos activar las propiedades automáticas, que nos permitirán asignar propiedades a archivos que encajen en un cierto patrón (su extensión, en este caso)  
  
Para que las propiedades automáticas se activen, tienen que buscar las siguientes líneas:  
  

**Código :**

```
### Section for configuring automatic properties.
# [auto-props]
### The format of the entries is:
###   file-name-pattern = propname[=value][;propname[=value]...]
### The file-name-pattern can contain wildcards (such as '*' and
### '?').  All entries which match will be applied to the file.
### Note that auto-props functionality must be enabled, which
### is typically done by setting the 'enable-auto-props' option.
# *.c = svn:eol-style=native
# *.cpp = svn:eol-style=native
# *.h = svn:eol-style=native
# *.dsp = svn:eol-style=CRLF
# *.dsw = svn:eol-style=CRLF
# *.sh = svn:eol-style=native;svn:executable
# *.txt = svn:eol-style=native
# *.png = svn:mime-type=image/png
# *.jpg = svn:mime-type=image/jpeg
```

  
  
Y allí quiten el comentario (el # y el espacio) de la segunda línea, dejando **\[auto-props\]**. Después, tienen que quitar los comentarios de cada una de las reglas que quieran aplicar, por ejemplo la línea sin comentar  

**Código :**

```
*.png = svn:mime-type=image/png
```

hará (entre otras cosas) que el navegador pueda mostrar las imágenes png sin forzar su descarga. También podemos añadir nuestros propios patrones, por ejemplo estos:  
  

**Código :**

```
*.html = svn:mime-type=text/html
*.css = svn:mime-type=text/css
*.swf = svn:mime-type=application/x-shockwave-flash
```

  
  
Así, la próxima vez que hagan un **commit** en los archivos, estos tendrán el header adecuado, que permitirá verlos en el navegador.  
  
Espero que les haya servido... aunque sé de uno a quien sí ![:P](/foros/images/smiles/icon_razz.gif)