---
title: "HMVC: Extensión para crear módulos o plugins en Codeigniter"
author: unknown
date: 2009-05-03
category: php-mysql-y-servidor
categoryName: "PHP, MySQL y Servidor"
views: 24221
originalUrl: https://www.cristalab.com/tutoriales/hmvc-extension-para-crear-modulos-o-plugins-en-codeigniter-c72439l/
---

Ya [he presentado](https://www.cristalab.com/tips/introduccion-al-framework-codeigniter-c65436l/) mi framework favorito [CodeIgniter](http://codeigniter.com/). Ahora les presentare una extensión que nos permitirá agregar un nuevo paradigma de crear aplicaciones modulares a nuestro framework. Nos permitirá crear aplicaciones independientes dentro de nuestra aplicación, parecido a lo que hace Drupal con sus módulos o Wordpress con sus plugins. Esta extensión se llama [HMVC](http://codeigniter.com/wiki/Modular_Extensions_-_HMVC/)  
  

## Instalación de HMVC

  

  
2.  [Instala y configura normalmente CI](https://www.cristalab.com/tips/introduccion-al-framework-codeigniter-c65436l/)  
    
3.  Verifica que funciona el controlador welcome en: **[http://tuaplicasion.com/?/welcome](http://tuaplicasion.com/?/welcome)**  
    
4.  Baja la [extensión HMVC](http://codeigniter.com/wiki/File:modular_extensions_5208.zip/).  
    
5.  Luego descomprimela y tendrás 3 archivos  
    
      
    2.  **Controller.php** lo pegaras en **system/libraries**  
        
    3.  **Modules.php** lo pegaras en **system/libraries**  
        
    4.  **MY\_Router** lo pegaras en **system/application/libraries**  
        
    
      
    
6.  En **system/application/** crearas la carpeta modules  
    
7.  En **modules** podrás crear tus módulos, los cuales tendrán la misma estructura que las carpetas en **application**, probaremos esto creando el modulo _enemigos_.  
    
      
    2.  en **system/application/modules** creas la carpeta enemigos con las sub-carpetas **controllers** y **views**  
        
    3.  en **system/application/modules/enemigos/controllers** creamos el controlador **enemigos.php**  
        
        **Código :**
        
        ```
        <?php
        class Enemigos extends Controller {
        
           function __construct()
           {
              parent::Controller();   
           }
           
           function index()
           {
              $this->load->view('lista_enemigos');
           }
        }
        ?>
        ```
        
          
        
    4.  En **system/application/modules/enemigos/views** creamos el controlador **lista\_enemigos.php**  
        
        **Código :**
        
        ```
        <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Strict//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-strict.dtd">
        <html xmlns="http://www.w3.org/1999/xhtml" xml:lang="en" lang="en">
        <head>
            <title>Mis Enemigos</title>
        </head>
        <body>
            <h1>Mis Enemigos</h1>
            <ul>
                <li>XKlibur</li>
                <li>Freddie</li>
                <li>Eldervaz</li>
                <li>Porcinos en general</li>
            </ul>
        </body>
        </html>
        ```
        
          
        
    
      
    
8.  finalmente probamos que nuestro nuevo modulo funciona (y que sabes reconocer a tus enemigos) **[http://tuaplicasion.com/?/enemigos](http://tuaplicasion.com/?/enemigos)**  
    
9.  notaras que **[http://tuaplicasion.com/?/welcome](http://tuaplicasion.com/?/welcome)** aun funciona ![;)](/foros/images/smiles/icon_wink.gif)