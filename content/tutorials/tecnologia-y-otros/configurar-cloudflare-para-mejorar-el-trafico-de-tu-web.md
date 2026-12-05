---
title: "Configurar Cloudflare para mejorar el tráfico de tu web"
author: andrewvergel
date: 2012-08-22
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 27554
originalUrl: https://www.cristalab.com/tutoriales/configurar-cloudflare-para-mejorar-el-trafico-de-tu-web-c107536l/
---

Buenas a todos, luego de un descanso sin escribir, hoy quise escribir este [tutorial](https://www.cristalab.com/tutoriales/) sobre cómo configurar un sitio web para que trabaje con la tecnología de Cloudflare.  
  

## Qué es Cloudflare y para qué funciona?

  
Cloudflare es un CDN.  

**Wikipedia :**

**Citando Wikipedia un CDN es**  
Una red de entrega de contenidos o red de distribución de contenidos (CDN, content delivery network en inglés) es una red superpuesta de computadoras que contienen copias de datos, colocados en varios puntos de una red con el fin de maximizar el ancho de banda para el acceso a los datos de clientes a través de la red. Un cliente tiene acceso a una copia de los datos cerca del cliente, en contraposición a todos los clientes que acceden al mismo servidor central, a fin de evitar cuellos de botella cerca de ese servidor.

  
  

## En dónde utilizamos Cloudflare en nuestro sitio web?

  
Lo podemos utilizar en todos los archivos estáticos, por ejemplo [CSS](https://www.cristalab.com/tags/css/), [Javascript](https://www.cristalab.com/tags/javascript/), imágenes o archivos varios.  

![](http://l4c.me/uploads/tutotial-cloudflare-para-cristalab-2-1345678365_full550.png)

  
  

## Cómo configuramos Cloudflare en nuestra web?

  
Lo primero que debemos hacer es registrarnos en [cloudflare.com](https://cloudflare.com) (Es gratis).  

![](http://l4c.me/uploads/tutotial-cloudflare-para-cristalab-4-1345678508_full550.png)

  
  
Registramos uno de nuestros [dominios](https://www.cristalab.com/tags/dominios/) en el sistema de cloudflare.com  

![](http://l4c.me/uploads/tutotial-cloudflare-para-cristalab-5-1345678565_full550.png)

  
  
Cloudflare buscará los [DNS](https://www.cristalab.com/tags/dns/) actuales del dominio y nos dará las instrucciones para configurar el nuevo dominio.  

![](http://l4c.me/uploads/tutorial-cloudflare-para-cristalab-6-1345678638_full550.png)  
![](http://l4c.me/uploads/tutorial-cloudflare-para-cristalab-7-1345678724_full550.png)

  
  
Nos permite configurar nuestros nombres de dominios a nuestros servidores, por ejemplo, para una configuración básica, debemos crear los siguientes registros de DNS:

*   **Un registro de Tipo A :** Indica a qué servidor apuntará el dominio principal.  
    
*   **Un registro de Tipo CNAME :** Esto indica que a un subdominio del dominio principal siempre le creo el registro WWW

  

![](http://l4c.me/uploads/tutorial-cloudflare-para-cristalab-8-1345678776_full550.png)

  
  
Y dejamos las opciones de seguridad por defecto. Continuamos:  
  

![](http://l4c.me/uploads/tutorial-cloudflare-para-cristalab-9-1345678831_full550.png)

  
  
Listo, ya nos dice a qué DNS debemos apuntar el dominio.  
  

![](http://l4c.me/uploads/tutorial-cloudflare-para-cristalab-10-1345678943_full550.png)

  
  

## Cómo hago para que mis archivos estáticos puedan pasar por Cloudflare?

  
La mejor práctica que he utilizado y me a funcionado muy bien es la de crear varios subdominios para apuntar este contenido, por ejemplo:  
  
**static.prueba.com** : Este dominio será utilizado para despachar los archivos JS, CSS y SWF.  
**img.prueba.com** : Este domino será utilizado para despachar las imágenes.  
  
Lo que demos hacer ahora es crear dos Registros CNAME.  

![](http://l4c.me/uploads/tutotial-cloudflare-para-cristalab-1-1345678265_full550.png)

  
  
Quedará de la siguiente forma:  

![](http://l4c.me/uploads/tutotial-cloudflare-para-cristalab-0-1345678185_full550.png)

  
  
La Nube en color naranja indica que pasa por la red de Cloudflare, la nube en color gris no pasa por cloudflare sino directo a nuestro [servidor](https://www.cristalab.com/tags/servidores/).  
  
Ahora configuramos en nuestro CPanel los subdominios apuntando a la carpeta en donde estará nuestro contenido.

*   A la carpeta **public\_html/static/** apuntaremos el subdominio **static.prueba.com**. Ésta puede contener dos carpetas: una **css/** y otra **js/**. Esto quiere decir que cuando se llame a un archivo, por ejemplo **[http://static.prueba.com/css/estilos.css](http://static.prueba.com/css/estilos.css)**, la red de cloudflare será la que lo despache al usuario final.  
      
    
*   A la carpeta **public\_html/img/** apuntaremos el subdominio **img.prueba.com**. Esta contiene los archivos de imagen, esto quiere decir que cuando se llame a un archivo, por ejemplo **[http://img.prueba.com/logo.jpg](http://img.prueba.com/logo.jpg)**, la red de cloudflare será la que lo despache al usuario final.  
    

  
  
Con esta configuración todo funcionará de maravilla y ya te estás ahorrando todo el ancho de banda de tus CSS, JS e Imágenes.  
  
Cualquier consulta o pregunta estamos a la orden, espero que les sirva a muchos.  
Saludos.  
  
@andrewvergel