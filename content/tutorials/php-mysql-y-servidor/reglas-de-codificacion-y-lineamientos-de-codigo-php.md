---
title: "Reglas  de codificación y lineamientos de código PHP"
author: Freddie
date: 2006-08-17
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 137543
originalUrl: https://www.cristalab.com/tutoriales/reglas-de-codificacion-y-lineamientos-de-codigo-php-c190l/
---

Siguiendo las sencillas reglas de esta guía permite una mejor organización y productividad en la programación de proyectos en equipos o en solitario. Gran parte de estas reglas están basadas en las guías de estilo de grandes proyectos libres, [como phpBB](https://www.cristalab.com/tutoriales/189/reglas-de-codificacion-y-lineamientos-de-diseno-de-css).

### Estándares generales

#### Tabs o Espacios.

En el contenido dentro de corchetes, siempre se identará este contenido con tabs. Cualquier editor decente puede configurarse para poner tabs en vez de espacios en la identación (Dreamweaver, Aptana, Eclipse, etc)

![](/images/tutos/guidelines/aptana.jpg)  
Aptana es uno de los editores que dan esa posiblidad

#### Cabecera del archivo

Siempre es importante que todos los archivos .php inicien con una cabecera específica que indique información de la versión, autor de los últimos cambios, etc. Es de cada equipo decidir si se quiere o no agregar más datos

```
/** 
*
* @Control de presentación de los weblogs. "weblog.php"
* @versión: 5.4.2      @modificado: 1 de Septiembre del 2006
* @autor: Freddie
*
*/
```

#### Comentarios en las funciones

Todas las funciones deben tener un comentario, antes de su declaración, explicando que hacen. Ningún programador debería tener que analizar el código de una función para conocer su utilidad. Tanto el nombre como el comentario que acompañe a la función deben bastar para ello.

#### Clases

Las clases serán colocadas en un archivo .php aparte, donde sólo se colocará el código de la clase. El nombre del archivo será el mismo del de la clase y siempre empezará en mayúscula. En lo posible, procurar que los nombres de clase tengan una sola palabra.

Las clases siguen las mismas reglas de las funciones, por tanto, debe colocarse un comentario antes de la declaración de la clase explicando su utilidad.

#### Hacks

Los hacks que sea necesario colocar en el código deben, como las clases o funciones, ser comentados y en lo posible animar a otros programadores a reemplazarlos o mejorarlos por soluciones mejores.

### Ubicación de archivos

En proyectos web o aplicaciones, generalmente se tendrán las siguientes carpetas:

*   **/ Carpeta raiz:** Aquí irán los archivos .php a los que accede el usuario directamente, interfaz, etc.
*   **clases:** Una carpeta conteniendo exclusivamente las clases usadas en el proyecto
*   **includes:** Todos los archivos que sean llamados por otros .php en forma de módulos o de librerías de funciones.
*   **db:** En caso de tener la posibilidad de usar varias bases de datos, aquí colocaremos los .php que manejen esas características multicapa para cada sistema de datos soportado.
*   **templates:** En caso de usar un sistema de plantillas (Como smarty o el de phpBB), aquí guardaremos todos los archivos .tpl

### Estilo y reglas de escritura de código PHP

#### Nombres de variables

Por más que parezca lo más "cool", se recomienda **no** adoptar la **notación hungara** en el código. Esta es aquella donde colocamos el tipo de datos antes del nombre de variable: _strNombre_ para un string. En lo posible **NO** la usen, muchos grandes proyectos creen firmemente que es una de las tecnicas de ofuscación de codigo más ampliamente usadas en la actualidad.

Los nombres deben ser descriptivos y concisos. No usar ni grandes frases ni pequeñas abreviaciones para las variables. Siempre es mejor saber que hace una variable con sólo conocer su nombre. Esto aplica para los nombres de **variables**, **funciones**, **argumentos de funciones** y **clases**.

Todos los nombres deben estar en minúscula (Excepto con las clases, donde la primera letra ha de ser mayúscula). En caso de usar más de una palabra, ésta será separada por un signo de underscore "**\_**".

En las **funciones**, es importante que el nombre denote su función inmediatamente. Cosas como _imprimir\_datos_ están bien, pero estaría mejor _imprimir\_datos\_usuario_. De igual manera, en los **argumentos** de las funciones queremos saber inmediatamente que estamos usando. Es mejor _crear\_usuario($nick, $email)_ que _crear($n, $e)_.

La filosofía es sencilla. No dañes la legibilidad del codigo por pereza. Por supuesto, aplica el sentido comun y no crees funciones de más de 4 palabras.

#### Siempre incluir corchetes

Es sencillo, si ibas a hacer esto:

```
if($cosa) funcion();
```

Mejor haz esto

```
if ($cosa)
{
	funcion();
}
```

No gastas mucho tiempo adicional y ganas muchísimo en legibilidad.

#### Corchetes o llaves. Donde colocarlas

Aunque esto sea motivo de peleas constantes en los equipos de trabajo, lo mejor es seguir el camino que permita mayor claridad en el desarrollo. Para ponerlo en pocas palabras, todos los corchetes van en una línea propia.

```
if (algo)
{
	for (iteracion)
	{
		//código
	}
}
while (condición)
{
	funcion();
}
```

#### Poner espacios entre signos

Otra cosa simple. Si tienes un signo binario, pon espacios a ambos lados. Tienes un signo unario, pon espacios a uno de sus lados. O en términos más simples, programa como si escribieras (bien) en español. Es algo muy sencillo que puede ayudar de gran manera en la lectura del código.

Esto está mal:

```
$a=0;
for($i=5;$i<=$j;$i++)
```

Esto está bien:

```
$a = 0;
for ($i = 5; $i <= $j; $i++)
```

#### Precedencia de operadores

Puedes ser un programador _hardcore_, pero, ¿En serio te sabes la precedencia de operadores en PHP? Como creemos que no, lo mejor es siempre usar paréntesis para estar seguro. Básicamente, la idea es no dejar operaciones complejas a freaks matematicos y estar seguros que nuestros compañeros en el equipo con menos “habilidad” comprendan todo sin problemas:

```
//¿Qué carajos da esto como resultado?
$bool = ($i < 7 && $j > 8 || $k == 4);

//En cambio, si lo pongo así, es obvio y sencillo
$bool = (($i < 7) && (($j < 8) || ($k == 4)));

//Pero este es incluso mejor, porque está más optimizado y su lectura es superior 
$bool = ($i < 7 && ($j < 8 || $k == 4));
```

#### Cadenas de texto entre comillas

PHP tiene dos formas de poner strings o cadenas de texto. Con comillas simples y con comillas dobles. La diferencia es que si usas comillas dobles y metes dentro del texto un nombre de variable, el compilador lo interpretará y reemplazará por su valor. Por ésta razón **siempre** has de usar comillas simples **a menos** que necesites hacer la interpolación de variables que permiten las dobles. Es difícil acostumbrarse porque ocurre sólo en PHP (Y algunos otros más malignos, Perl4Life) pero por eso es PHP.

Por supuesto hay casos especiales donde es mejor usar dobles comillas (Como cuando usas caracteres de escape **\\** intensivamente) así que siéntete con libertad de romper ésta regla cuando sea en pro de mejorar la lectura del código.

#### Números dentro del código

A veces ponemos números especiales dentro de nuestro código para situaciones especiales. **NO LO HAGAS**. Si necesitas poner un número especial, conviértelo en constante y entonces impleméntalo. Ejemplo:

```
define('ARTICULOS_PORTADA', 10);
for ($i = 0; $i < ARTICULOS_PORTADA; $i++)
{
```

#### Operadores unarios de suma y resta.

Es sencillo, úsalos en una sola línea y a la derecha, ejemplo:

```
//Esto está MAL
$cosa = $matriz[$i--];
$otra = $matriz[++$y];

//Esto está BIEN
$y++;
$cosa = $matriz[$i];
$otra = $matriz[$y];
$i--;
```

#### Condicionales de una sola línea

Úsalas sólo para hacer cosas simples. En lo posible siempre utiliza if

```
//Sólo en estos casos son validas
$min = ($i < $j) ? $i : $j;
```

#### No uses variables sin inicializar

Si no tienes control sobre el valor de una variable, verifica que esté inicializada. Esto lo permite PHP de la siguiente manera:

```
//Mal hecho:
if ($cliente == 5) ...

//Bien hecho
if (isset($cliente) && $cliente == 5) ...
```

Pero **sólo** usa está opción cuando **no** tengas el control o no estés seguro que valor pueda tener la variable (Como en variables que llegan por parámetro o por GET, etc)

#### Instrucción “switch”

Esta es una de las cosas más feas de los lenguajes con estilo de C. Cuando debas usarla, intenta seguir el siguiente estilo:

```
switch ($mode)
{
        case 'modo1':
               // Codigo de exito
        break;

        case 'modo2':
               // Algoritmo que me retirará a los 25 años
        break;

        default:
               // Código si todo falla
        break;
}
```

No obligatorio, pero recomendado.

La programación de proyectos PHP en grupo se hace mucho más efectiva aplicando estas reglas. Si deseas ampliar esta información y conocer otras guías como reglas para efectuar consultas SQL, para crear plantillas de diseño o para otros casos avanzados, te invitamos a leer las [Coding Guidelines de phpBB](http://area51.phpbb.com/docs/coding-guidelines.html). De igual manera, puedes acceder a nuestra [guía de estilo en CSS](https://www.cristalab.com/tutoriales/189/reglas-de-codificacion-y-lineamientos-de-diseno-de-css) para un documento similar aplicado al mundo del diseño web.

Recuerda enviarnos cualquier sugerencia de este documento a [nuestro correo](/cdn-cgi/l/email-protection#453220272824363120370526372c3631242924276b262a28).