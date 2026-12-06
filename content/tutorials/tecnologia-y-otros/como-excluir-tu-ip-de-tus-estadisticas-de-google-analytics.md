---
title: "Cómo excluir tu IP de tus estadísticas de Google Analytics"
author: "[Ray]"
date: 2009-07-09
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 60840
originalUrl: https://www.cristalab.com/tutoriales/como-excluir-tu-ip-de-tus-estadisticas-de-google-analytics-c75831l/
---

Cuando empezamos a dar seguimiento a algún sitio web, comunmente usamos [Google](https://www.cristalab.com/tags/google/) [Analytics](https://www.cristalab.com/tags/analytics/), pues es un software sencillo y extensible, y una de las cosas que necesitamos en nuestras estadísticas, es que sean precisas.  
  
Para ello necesitamos filtrar algunos datos que puedan causar imprecisiones en las estadísticas. Excluir nuestra IP, para que no sea tomada en cuenta por Analytics a la hora de mostrar las estadísticas de nuestro sitio puede ayudarnos en esto.  
  

## ¿En qué afecta no filtrar mi IP?

  
El no excluir tu IP de Analytics, hace que los datos sean imprecisos. El ejemplo más claro son las visitas: Si usas un sistema de administración de contenido, como WordPress, cada vez que entras ahí, Analytics lo registra como visita, cada vez que vas a la página de plugins o al panel de escribir entrada, se cuenta como visita a tu sitio web.  
  
Si recibes muchas vistas, puede que el cambio no sea notorio, aunque también depende de cuantas veces entras a tu sitio web.  
  
Esto no solo afecta al número de visitas, sino a todos los aspectos en general, como al porcentaje de visitantes con cierto navegador. Tus visitas afectarán las gráficas.  
  
Así que ahora que sabes para qué hacer esto, procedamos a hacerlo:  
  

## Averiguando tu dirección IP

  
El primer paso será saber cual es tu dirección IP, para ello puedes ir a [What Is My IP Adress](http://whatismyipaddress.com/).  
  
Ahí verás tu IP ![:)](/foros/images/smiles/icon_happy.gif)  
  

## Filtrando la IP

  
Una vez que sabemos cual es nuestra IP, debemos de [entrar en la cuenta de Analytics](https://www.google.com/analytics/es-ES/).  
  
Y en el perfil al que deseamos excluir nuestra IP, nos vamos en la sección **Acciones** y damos click en _Editar_  
  

![](https://www.cristalab.com/images/tips/google/analytics-ip/analytics-ip01.gif)

  
  
Ahora nos situamos en el apartado **Filtros** y entonces damos click sobre _Añadir nuevo filtro_  
  

![](https://www.cristalab.com/images/tips/google/analytics-ip/analytics-ip02.gif)

  
  
Y ahora configuraremos el filtro:  
  

### Configurando el filtro

  
Tendremos varios campos a llenar, así que empecemos:  
  
Primero, de las dos opciones que tenemos, seleccionamos **Añadir un filtro nuevo al perfil**, luego, en **Nombre del filtro** escribimos algún nombre que nos permita identificarlo, en este caso lo llamo _Excluir mi IP_  
  
Y ahora en **Tipo de filtro** escogemos _Excluir todo el tráfico procedente de una dirección IP específica_  
  
En **Dirección IP** escribimos nuestra IP (recuerda colocar una barra invertida (\\) antes de cada punto -[¿Por qué?](https://www.google.com/analytics/settings/edit_profile_filter?id=16024565&rid=1843051&scid=6494982)\-)  
  

![](https://www.cristalab.com/images/tips/google/analytics-ip/analytics-ip03.gif)

  
  
Y ahora solo damos en **Guardar cambios** y nuestra IP no se tomará en cuenta a la hora de realizar los análisis, es muy simple, sencillo y rápido.