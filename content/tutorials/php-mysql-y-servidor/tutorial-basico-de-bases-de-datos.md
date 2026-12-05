---
title: "Tutorial básico de bases de datos"
author: Hernán
date: 2005-01-16
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 475021
originalUrl: https://www.cristalab.com/tutoriales/tutorial-basico-de-bases-de-datos-c75l/
---

### Introducción

Este tema suele traer grandes dolores de cabeza cuando se trata de ser abordado usualmente, ya que muchos tutoriales parten de la base que uno sabe que es una base de datos, los diferentes tipos y como se usan. Así que este tutorial no pretende ser de ayuda para desarrollar ningún sistema, sino que su fin es el de explicar el sentido de las bases de datos y sus conceptos más básicos para así poder adentrarse cómodamente en el desarrollo de sistemas con bases de datos.

Primero vamos a partir con una serie de preguntas frecuentes que me fui encontrando:

### FAQ

**¿Qué es una DB?**  
Data Base = Base de datos en inglés  
  
**¿Qué es una BBDD o BD?**  
Base de datos  
  
**¿Para qué sirve una DB?**  
Almacenar datos  
  
**¿Cómo se aprende a programar en mySQL?**  
No se aprende, mySQL es una base de datos, no un lenguaje  
  
**¿SQL es una base de datos?**  
SQL server sí, pero SQL es un lenguaje  
  
**¿Cuántos tipos hay?**  
Muchos, pero los habituales en web son Access, mySQL y SQL Server 2000  
  
**¿Necesito algún lenguaje especial para conectarme?**  
Sí, SQL es el lenguaje para interactuar con las bases de datos  
  
**¿Qué es un Query?**  
Una consulta a la base de datos  
  
**¿Qué es ABM?**  
Alta, Baja y Modificación de cualquier cosa. Usualmente de una base de datos que contiene datos.  
  
**¿Qué es CMS?**  
Control Managment System : Un panel de control que administra un web site, y a menudo una base de datos.

Ahora, aclaradas estas dudas básicas, vamos al grano. Separaré en varios items la explicación a fin de un mejor orden.

### Funcionalidad de un DB

Una base de datos (sea cual sea) es un soporte digital que tiene como fin el almacenamiento masivo de información en formato texto plano. No es capaz de almacenar imágenes como se cree, sino que almacena las rutas (path) de dichas fotos; ni almacena otro tipo de datos; sino que almacena sus rutas de acceso de ser necesario.

Las bases de datos, son utilizadas en sistemas que requieren una interacción fluida con la aplicación; estas se encargan muchas veces de administrar, editar, y dar de alta. Usualmente la base de datos, esta ligada a la programación directa del site, causando que una edición en ella cause una modificación directa en lo que ve el usuario.

Ejemplos de aplicación de una base de datos (entiéndase que están ligadas a un lenguaje dinámico como PHP o ASP):  
E – comerce, Agendas, Libros de visitas, foros, portales, etc

### Estructura normal de una DB

Una base de datos, a fin de ordenar la información de manera lógica, posee un orden que debe ser cumplido para acceder la información de manera coherente.

Cada base de datos tiene una o más tablas, las cuales cumplen la función de contener los campos. Un ejemplo de tabla sería “contactos”. Para entender mejor esto, sería como un libro en el excel. Mientras que los campos serían las columnas del excel donde se ordena cada datos insertado al libro. Ejemplo “id, nombres, apellidos, teléfono”. Y luego finalmente tenemos las filas (row), que son la información propiamente dicha.

_Por consiguiente una base de datos posee el siguiente orden jerárquico:_

*   Tablas
*   Campos
*   Registros

### Tipos usuales de bases de datos en la Web

En la web, se suelen usar 3 tipos de bases de datos:

**Access**: Es una base de datos desarrollada por Microsoft comúnmente utilizada bajo el lenguaje ASP (Active Server Pages). Esta base de datos, debe ser creada bajo el programa access, el cual crea archivo .mdb con la estructura ya explicada. El programa usa un entorno gráfico normal, y es muy parecido a usar excel.

**MySQL**: Es una base de datos con licencia GPL basada en un servidor, puede ser sólo creada por código. Usualmente se utiliza el programa phpMyAdmin como soporte para administrar la base de datos en el nivel de programación (a un usuario normal le resultaría complicado utilizarla desde linea de comandos).

**SQL Server**: Es una base de datos más potente que access desarrollada por Microsoft también, que se supone es recomendable arriba del millon datos.

**PostgreSQL / Oracle**: Son realmente mucho más poderosas que todas las antes mencionadas, aunque también se duplican los problemas. Administra muy bien grandes cantidades de datos, y suelen ser utilizadas en intranets y sistemas de gran calibre.

### Lenguaje SQL

Este es el lenguaje que se utiliza para conectarse a una base de datos. Son sentencias, que realizan un query (consulta) a la DB a fin de que esta les responda con una cantidad de datos limitada según lo buscado. Básicamente, existen muchísimas funciones de SQL, pero detallaré las más usuales, con las cuales se pueden lograr una interacción buena con la DB.

**Insertar Datos a una Tabla especifica:**

INSERT INTO \`Nombre Tabla\` (\` Nombre Campo \` , \` Nombre Campo \` , \`Nombre Campo\`) VALUES ('Valor', ' Valor', ' Valor ');

**Editar Datos de una fila especifica**

UPDATE \` Nombre Tabla \` SET \` Nombre Campo \` = 'Valor', \` Nombre Campo \` = ' Valor',\` Nombre Campo \` = ' Valor' WHERE \`id\` = 'Numero Fila';

**Nota**: Siempre se incluye el campo id, a fin de identificar con un valor numérico una fila.

**Borrar una Fila**

DELETE FROM \` Nombre Tabla \` WHERE \`id\`='Numero Fila';

**Seleccionar datos de una Fila**

SELECT Nombre Campo, Nombre Campo FROM Nombre Tabla where id = Numero Fila;

**Buscar datos dentro de una tabla**

SELECT Nombre Campo FROM Nombre Tabla where Nombre Campo LIKE '%".Concepto de Búsqueda."%;

**Contar Registros totales en un campo**

SELECT COUNT (Nombre Campo) FROM Nombre Tabla;

### Conclusión

Las bases de datos son soportes capaces de almacenar grandes cantidades de datos usando SQL como el lenguaje “consultor” de esos datos.