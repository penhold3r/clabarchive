---
title: "Desactivar User Account Control de Windows Vista"
author: penHolder
date: 2007-10-02
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 43433
originalUrl: https://www.cristalab.com/tutoriales/desactivar-user-account-control-de-windows-vista-c46488l/
---

Una de las características que más molestan al empezar a utilizar Windows Vista es el **UAC** (User Account Control). Es el causante de mensajes molestos como "Un programa no identificado desea tener acceso a este equipo" o "Necesita confirmar esta operación". El común aviso de "Cancel or Allow"  
  
Si somos el administrador del equipo, cualquier operación, como instalar un programa o copiar una carpeta a Archivos de Programa, Vista nos mostrará un cuadro de diálogo preguntándonos si estamos seguros de que queremos permitir la operación.  
  
Desactivar estas confirmaciones es muy sencillo:  
**Inicio -> Panel de Control -> Cuentas de usuario y protección infantil -> Cuentas de usuario -> Activar o desactivar el Control de cuentas de usuario**  
Desmarcamos la casilla **Usar el Control de cuentas de usuario (UAC) para ayudar a proteger el equipo**.  
  
O:  

*   Run - msconfig  
    
*   Seleccionar pestaña Tools  
    
*   Seleccionar Disable UAC  
    
*   Presionar Launch  
    
*   Reiniciar Windows Vista

Y los mensajes nunca volverán.