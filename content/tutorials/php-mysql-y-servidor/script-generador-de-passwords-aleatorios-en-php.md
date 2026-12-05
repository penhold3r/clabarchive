---
title: "Script Generador de Passwords aleatorios en PHP"
author: unknown
date: 2005-07-07
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 83967
originalUrl: https://www.cristalab.com/tutoriales/script-generador-de-passwords-aleatorios-en-php-c8514l/
---

Es sencillo, pero lo tuve que realizar y mira... ya os lo dejo de regalo  
  

**Código :**

```
<? 
$str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890";
$cad = "";
for($i=0;$i<12;$i++) {
$cad .= substr($str,rand(0,62),1);
}
print $cad;
?>
```

  
  
Es muy muy basico, pero funciona!