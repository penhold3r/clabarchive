---
title: "Trabajo ágil entre ramas con Git Stash"
author: LeonidasEsteban
date: 2014-02-17
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 13365
originalUrl: https://www.cristalab.com/tutoriales/trabajo-agil-entre-ramas-con-git-stash-c112785l/
---

Muchas veces a la hora de [trabajar con Git](https://www.cristalab.com/tags/git/) en proyectos que requieren que pongas atención a múltiples ramas del mismo desarrollo nos encontramos con este problema: tenemos cierto avance que nos dolería perder si no guardamos los cambios y nos moviéramos a otra rama. Esto podría resolverse haciendo un ya conocido _commit_ y seguir con nuestra vida.  
  
Ahora pongamos atención a un segundo caso de uso: imagina que todo este código lo quieres mover a otra rama por alguna razón o simplemente no quieres hacer el commit.  
  
Para esto traigo una solución muy sencilla que nos brindará una vida más plena y productiva.  
  

## Git Stash

  
Nosotros podemos esconder código y movilizarlo a donde nos dé la gana y es muy fácil gracias a “stash”.  
  

**Código :**

```
git status
```

  
  

![](http://clabie.com/uploads/5302351fe5e4581c5400000b_o.png)

  
  
En este caso he hecho modificaciones en base\_landing.html y estoy en la rama “master”. El cambio no está completo y quiero cambiar de rama para hacer otra modificación en, por ejemplo, “newLanding”.  
  

**Código :**

```
git checkout newLanding
```

  
  

![](http://clabie.com/uploads/530235c1e5e4581c5400000c_o.png)

  
  
Ok… no puedo cambiar de rama si no hago un commit antes en master… o... **hago un stash** ![:D](/foros/images/smiles/icon_sunrise.gif)  
  

**Código :**

```
git stash
```

  
**![](http://clabie.com/uploads/5302367be5e4581c5400000d_o.png)**  
  
¡Listo! git ha creado una rama virtual que podremos usar en cualquier momento y por supuesto ahora nos podemos mover a “newLanding”.  
  

![](http://clabie.com/uploads/530236ebe5e4581c5400000e_o.png)

  
  
Estando en “newlanding” podemos hacer todo el trabajo que necesitemos para luego volver a "master" y seguir.  
  

![](http://clabie.com/uploads/5302379fe5e4581c54000010_o.png)

  
  
Y ahora, claro, lo más importante: aplicar los cambios para seguir nuestra vida en master.  

**Código :**

```
git stash apply
```

  

![](http://clabie.com/uploads/53023757e5e4581c5400000f_o.png)

  
  
¡Y listo! es así como volvemos a nuestro trabajo que habíamos dejado aplazado.  
  
Si quieres saber más sobre **stash**y sus posibilidades puedes revisar [Git Tools Stashing](http://git-scm.com/book/en/Git-Tools-Stashing)