---
title: "Verificar más de una variable con isset"
author: unknown
date: 2009-05-20
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 65752
originalUrl: https://www.cristalab.com/tutoriales/verificar-mas-de-una-variable-con-isset-c73256l/
---

La función _**isset**_ puede recibir muchos parámetros, retornará _**true**_ si todas las variables que se le pasaron de argumentos están definidas, _**false**_ en caso contrario.  
  
**Demostración**  

**Código :**

```
<?php
var_dump(isset($_POST["login"], $_POST["password"]));
?>
```

  
  
**salida:**  

**Código :**

```
bool(true) || bool(false)
```

  
  
Aclaro antes de que me griten, _**isset**_ no es una función como tal, es una construcción de lenguaje. Por lo que, no podrás nunca pasarle un literal ni funciones variables como argumento, **siempre debe ser una variable**. Y por ser construcción de lenguaje su ejecución es mucho más rápida que el uso de cualquier función que encuentres para hacer una operación similar.  
  
**Más información:** [isset](http://www.php.net/isset).