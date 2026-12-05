---
title: "Codificación automática en Dreamweaver CS4"
author: Siriö
date: 2009-07-09
category: html-css-y-javascript
categoryName: "HTML, CSS y Javascript"
views: 26476
originalUrl: https://www.cristalab.com/tutoriales/codificacion-automatica-en-dreamweaver-cs4-c75847l/
---

Dada la importancia de la legibilidad y claridad de los contenidos, se pueden publicar Sitios Web en los que se visualicen distintos caracteres en distintos idiomas. [Adobe Dreamweaver CS4](https://www.cristalab.com/tags/dreamweaver/), puede publicar contenidos escritos en distintos idiomas simultáneamente, mediante procedimientos llamados codificación.  
  

## Procedimiento de Codificación

  
Para que las páginas se visualicen en distintos caracteres, se debe codificar el documento en un formato Unicode establecido.  
  
Es el estándar de codificación de caracteres, diseñado para facilitar la transmisión y visualización de textos de múltiples lenguajes, ideogramas, dialectos y lenguas muertas.  
Unicode define tres formas de codificación bajo el nombre UTF o Formato de Transformación Unicode (Unicode Transformation Format):  

*   UTF-8: codificación orientada a byte con símbolos de longitud variable  
    
*   UTF-16: codificación de 16 bits de longitud variable optimizada para la representación del plano básico multilingüe (BMP)  
    
*   UTF-32: codificación de 32 bits de longitud fija, y la más sencilla de las tres

  

## Nuevo Documento

  
1- Crearemos una pagina nueva, Archivo>Nuevo o Ctrl+N y se muestra los detalles del Tipo de Pagina y Diseño  
  

![](http://l4c.me/uploads/preferencias-de-nuevo-documento-1247105438_full550.jpg)

  
2- Presionamos sobre el botón Preferencias, vemos los parámetros para un Nuevo Documento:  

*   Documento Predeterminado: Podemos elegir entre HTML, Js, ASP, PHP, ActionScript, entre otras…  
    
*   Formato de Archivo: Podemos editar manualmente la extensión  
    
*   Tipo de Documento: Definimos la descripción de estructura y sintaxis del documento:  
    *   HTML 4.01 Estricto: Nueva versión de HTML 4 con opciones de multimedia, lenguajes de scripts, hojas de estilo, mejores servicios de imprenta, y los documentos que son más accesibles a los usuarios con discapacidad.  
        
    *   HTML 4.01 Transicional: Nueva versión de HTML 4 compatible con versiones anteriores.  
        
    *   XHTML 1.0 Estricto: Es similar a HTML cumpliendo con las especificaciones XML, para definir estructuras CSS.  
        
    *   XHTML 1.0 Transicional: Tipo de documento XHTML 1 compatible con navegadores antiguos.  
        
    *   XHTML 1.1: Una reformulación de XHTML 1.0 Strict usando módulos definidos y frameworks XHTML. El propósito de este tipo de documento es servir de base para el futuro XHTML ampliado la familia de “tipos de documentos” y proporcionar una respuesta coherente, con visión de futuro de tipo de documento limpiamente separada de la obsoleta.  
        
    *   XHTML Movile 1.0: DTD específicos para dispositivos móviles.  
        
    *   Codificación Predeterminada: Lista de Entidades de Caracteres para un lenguaje determinado.

  
Si especifica Occidental Europeo (Latin), se insertará esta etiqueta meta:  

**Código :**

```
<meta http-equiv="Content-Type" content="text/html; charset=iso-8859-1">
```

  
  
Si especifica japonés (Shift JIS), se insertará esta etiqueta meta:  

**Código :**

```
<meta http-equiv="Content-Type" content="text/html; charset=Shift_JIS">
```

  
  
Si especifica Multilingüe (Unicode UTF-8 ), se insertará esta etiqueta meta:  

**Código :**

```
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
```

  
  
Si selecciona Unicode (**UTF-8**) como codificación predeterminada, puede incluir una marca de orden de bytes (BOM) en el documento seleccionando la opción Incluir firma Unicode (BOM). Una BOM está formada por entre 2 y 4 bytes situados al comienzo de un archivo de texto que identifican a un archivo como Unicode y, en este caso, el orden de los bytes siguientes. Dado que UTF-8 carece de orden de bytes, la adición de una BOM UTF-8 es opcional. Es obligatoria en el caso de UTF-8, UTF-16 y UTF-32.  
  
Puede poner tilde a “Utilizar al Abrir Archivos” para que una pagina codifique automáticamente un documento no definido.  
  

### Formulario de Normas Unicode

  
Normalización de codificaciones elegidas, normalización es el proceso mediante el cual se verifica que todos los caracteres que se pueden guardar de formas diferentes se guardan de la misma forma. Puede elegir entre las siguientes pero Adobe recomienda el Formulario C:  

*   C (Descomposición canónica, seguido por Composición Canoníca)  
    
*   D (Descomposición Canoníca)  
    
*   KC (Compatibilidad de descomposición, seguido por Composición Canoníca)  
    
*   KD (Descomposición de Compatibilidad)

  
Podemos incluir una firma BOM en todos los documentos que generemos.  
  
Una vez definida la incorporación de los contenidos en distintos idiomas se guarda el archivo (Ctrl+S) y se publica el documento.