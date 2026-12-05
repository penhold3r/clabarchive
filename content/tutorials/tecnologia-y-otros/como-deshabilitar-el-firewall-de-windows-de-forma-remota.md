---
title: "Cómo deshabilitar el firewall de Windows de forma remota"
author: Mania
date: 2007-10-17
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 82316
originalUrl: https://www.cristalab.com/tutoriales/como-deshabilitar-el-firewall-de-windows-de-forma-remota-c47161l/
---

Antes de que nadie exclame _**¡Genial!¡Voy a juakear hasta a mi abuela!**_ sabed que esto es un **recurso para administradores de red**, por lo que no sirve en equipos fuera de tu [LAN](https://es.wikipedia.org/wiki/Red_de_%C3%A1rea_local).  
  

### ¿Que necesito?

*   La máquina remota ha de estar dentro de tu LAN.  
    
*   Tener derechos de administrador en tu red o en la máquina remota.  
    
*   Un [Ipod nano vídeo](http://www.apple.com/es/ipodnano/) para ver tus videos musicales preferidos mientras lo haces y así ser más cool.  
    Lo ultimo es opcional.

  
  

### ¿Como lo hago?

A decir verdad es tan sencillo como ejecutar un comando:  

**Código :**

```
REG ADD \\host\HKLM\SYSTEM\ControlSet001\Services\SharedAccess\Parameters\FirewallPolicy\DomainProfile /v EnableFirewall /t REG_DWORD /f /d 0
```

Donde _host_ lo sustituimos por el nombre del pc remoto o por su IP.  
  
Yo me he hecho un sencillo [batch](https://es.wikipedia.org/wiki/Batch) para no tener que escribirlo cada vez.