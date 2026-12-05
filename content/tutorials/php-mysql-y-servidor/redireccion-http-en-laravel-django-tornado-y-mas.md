---
title: "Redirección HTTP en Laravel, Django, Tornado y más"
author: yograterol
date: 2014-04-02
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 14843
originalUrl: https://www.cristalab.com/tutoriales/redireccion-http-en-laravel-django-tornado-y-mas-c113117l/
---

Muchas veces en un proyecto web necesitamos obligatoriamente hacer redirecciones tanto temporales como permanentes, o con algún otro código de dirección, y básicamente el procedimiento es el mismo en todos los casos. Veamos los [casos de uso en distintos frameworks.](https://www.cristalab.com/tags/frameworks/)  
  

![](http://clabie.com/uploads/533c834efd7cd4ff0d000003_m.png)

  
  

## Redirección en Django

  

**Código :**

```
from django.shortcuts import redirect

def vista(request):
    ...
    return redirect('http://www.cristalab.com/', permanent=Trie|False)
```

  
  

## Redirección en Flask

  

**Código :**

```
from flask import redirect

@app.route('/')
def home():
    return redirect('http://www.cristalab.com', code=301)
```

  
  

## Redirección en Tornado

  

**Código :**

```
from tornado.web.RequestHandler import redirect

class MainHandler(tornado.web.RequestHandler):
    def get(self):
        return redirect('http://www.cristalab.com', status=302) # Puede usar tambien permanent=True
```

  
  

## Redirección en Pyramid

  

**Código :**

```
from pyramid.httpexceptions import HTTPFound

def mivista(request):
     request.response_status = '301 Moved Permanently'
     return HTTPFound(location='http://www.cristalab.com')
```

  
  

## Redirección en Rails

  

**Código :**

```
redirect_to 'http://www.cristalab.com', status: 301
```

  
  

## Redirección en Laravel

  

**Código :**

```
return Redirect::away('http://www.cristalab.com', 301);
```