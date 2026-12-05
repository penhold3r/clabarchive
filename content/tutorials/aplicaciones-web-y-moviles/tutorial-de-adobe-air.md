---
title: "Tutorial de Adobe AIR"
author: Zguillez
date: 2007-04-02
category: aplicaciones-web-y-moviles
categoryName: "Aplicaciones web y moviles"
views: 135231
originalUrl: https://www.cristalab.com/tutoriales/tutorial-de-adobe-air-c217l/
---

Esta segunda parte del tutorial está dedicada a Adobe [Apollo](https://www.cristalab.com/tips/tags/apollo). Un programa para crear aplicaciones de escritorio. No olvides leer el primer tutorial, la [guía basica de desarrollo en Flex Builder 2](https://www.cristalab.com/tutoriales/216/guia-de-adobe-flex-builder-2-para-principiantes).

Para más información sobre Apollo recomiendo la lectura de estos dos artículos:

*   [Adobe Apollo, programas de escritorio con Flash, PDF o Ajax](https://www.cristalab.com/blog/33654/adobe-apollo-programas-de-escritorio-con-flash-pdf-o-ajax)
*   [Crea tu primera aplicación con Adobe Apollo Alpha](https://www.cristalab.com/blog/36577/crea-tu-primera-aplicacion-con-adobe-apollo-alpha)

Apollo no es un programa en si, si no que más bien es una extensión de Flex, que permite exportar las aplicaciones de Flex a aplicaciones de escritorio. por lo tanto para poder trabajar con Apollo deberemos instalarnos el **plugin de Apollo** para **Flex Builder 2.0.1**.

*   [Apollo Extension for Adobe Flex Builder 2.0.1](http://www.adobe.com/cfusion/entitlement/index.cfm?e=labs%5Fapollo#extension)

Aparte del plugin para Flex deberemos instarnos "**Apollo Runtime**" para poder ejecutar las aplicaciones Apollo en nuestro ordenador.

*   [Apollo Runtime](http://www.adobe.com/cfusion/entitlement/index.cfm?e=labs%5Fapollo#runtime)

**Nota:** Para realizar estas descargas hay que estar registrado en [Adobe Labs](http://labs.adobe.com/).

### Crear una aplicación nueva de Apollo

Con el plugin de Apollo instalado en **Flex Builder** estaremos listos para crear un nuevo **proyecto Apollo**.

*   _**FILE > NEW > Apollo Project**_

![img](/images/tutos/flexapollo/20.jpg)

_Nuevo proyecto de Apollo_

De la misma manera que hipismos con el proyecto Flex, asignaremos el tipo de acceso a datos básico.

![img](/images/tutos/flexapollo/21.jpg)

_Tipo de aplicación_

En este caso como nombre de proyecto utilizaremos "**DEMO2**".

Al crear el proyecto se crean los archivos y carpetas necesarios.

![img](/images/tutos/flexapollo/22.jpg)

_Carpeta del proyecto_

Si nos fijamos en el panel "**Components**", el plugin de Apollo nos ha añadido al **Flex Builder** una serie de componentes propios de **Apollo**.

![img](/images/tutos/flexapollo/23.jpg)

_Componentes de Apollo_

Abrimos la visualización del **código del documento** de la aplicación Apollo "**DEMO2.mxml**", y comprobamos que la estructura del documento es la misma que en los documetos Flex. Lo único que cambia es la etiqueta de la aplicación que pasa a llamarse "**ApolloApplocation**".

*   **_<mx:Applocation></mx:Applocation>_** --> Aplicación Flex
*   **_<mx:ApolloApplocation></mx:ApolloApplocation>_** --> Aplicación Apollo

![img](/images/tutos/flexapollo/24.jpg)

_Código de la aplicación Apollo_

El resto del código de la aplicación Apollo es exactamente el mismo que el realizado en la aplicación Flex. Así que podemos **copiar y pegar** el código realizado anteriormente.

![img](/images/tutos/flexapollo/25.jpg)

_Código de la aplicación Apollo_

### Compilar la película Flex

De igual manera, para compilar la película y visualizar el resultado clicaremos en el botón "**Run**" situado en el **ToolBar**.

![img](/images/tutos/flexapollo/26.jpg)

_Compilar aplicación_

Al compilar la aplicación se nos abrirá en primer plano y podremos probarla.

![img](/images/tutos/flexapollo/27.jpg)

_Aplicación DEMO2_

### Exportar la aplicación

Una vez tenemos la aplicación finalizada la exportaremos a **archivo .AIR** para poder ejecutarla desde el escritorio.

*   _**FILE > Export...**_

Al exportar la aplicación seleccionaremos "**Apollo / Deployable AIR file**".

![img](/images/tutos/flexapollo/28.jpg)

_Exportar aplicación_

Seleccionaremos el archivo "**app.xml**" de nuestro proyecto.

![img](/images/tutos/flexapollo/29.jpg)

_Seleccionar aplicación a exportar_

**Nota:** Es posible que nuestro proyecto conste de diferentes archivos -app.xml, para poder exportar diferentes aplicaciones[](http://labs.adobe.com/).

El siguiente paso será incluir en nuestra aplicación los archivos externos que utilicemos en la aplicación. Los seleccionaremos marcandolos en la casilla izquierda. En nuestro caso como no hemos utilizado ningún archivo externo ignoraremos este paso.

También indicaremos el nombre de nuestra aplicación. La llameremos "**DEMO2**". La exportaremos en el escritorio.

![img](/images/tutos/flexapollo/30.jpg)

_Exportación de la aplicación_

**Nota:** Deberemos añadir los archivos externos que utilicemos en la aplicación. Todos los archivos Jpeg, XML, CSS utilizados.

Una vez exportada la aplicación, esta aparecerá en el escritorio.

![img](/images/tutos/flexapollo/31.jpg)

_Aplicación DEMO.air_

Para **instalar la aplicación** haremos doble-click en el **archivo AIR**.

![img](/images/tutos/flexapollo/32.jpg)

_Instalación de la aplicación_

Finalizada la instalación se nos abrirá la aplicación.

![img](/images/tutos/flexapollo/33.jpg)

_Aplicación DEMO.app_

La instalación del archivo .AIR de Apollo lo que nos ha hecho es instalar una aplicación .app (en Mac). Esta aplicación quedará guardada en nuestra carpeta de Aplicaciones.

![img](/images/tutos/flexapollo/34.jpg)

_Aplicación DEMO.app_

**Nota:** Si estamos trabajando en **PC** la aplicación instalada será un **.exe**, y quedará guardada en la carpeta "**Documents and Settings/USUARIO/Program Files**". Un mismo archivo .air permite instalar la aplicación tanto en **Mac** como en **Pc**, sin importar en que plataforma a sido compliada. Eso si, requiere que el usuario tenga instalado el **Runtime de Apollo**, para poder ejecutar el archivo **.air**.

**Nota:** La próxima vez que queramos ejecutar la aplicación utilizaremos este archivo **.app** o **.exe**, no es necesario volver a instalar la aplicación desde el archivo **.air**.

[Descargar Archivo](/files/ejemplos/flexapollo/flex_apollo.zip)