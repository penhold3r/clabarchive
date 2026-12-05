---
title: "Cómo desactivar IPv6 en Mandriva Linux"
author: Drakedalfa
date: 2007-04-15
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 17716
originalUrl: https://www.cristalab.com/tutoriales/como-desactivar-ipv6-en-mandriva-linux-c37899l/
---

Para desactivar ipv6 en Mandriva para evitar los DNS mal configurados de los ISPs (lo que hace que la navegación por la red sea muy lenta) hay que hacer lo siguiente:  

1.  Agregar "alias net-pf-10 off" y "alias ipv6 off" a /etc/modprobe.conf así:  
    
    **Código :**
    
    ```
    # Tarjeta de red
    
    alias eth0 8139too
    
    # Tarjetas de sonido
    
    #remove snd-intel8x0 /sbin/modprobe -r snd-pcm-oss; 
    #/sbin/modprobe --first-time -r --ignore-remove snd-intel8x0
    #install snd-intel8x0 /sbin/modprobe --first-time --ignore-install snd-intel8x0 
    #&& { /sbin/modprobe snd-pcm-oss; /bin/true; }
    
    remove snd-cmipci /sbin/modprobe -r snd-pcm-oss; 
    /sbin/modprobe --first-time -r --ignore-remove snd-cmipci
    install snd-cmipci /sbin/modprobe --first-time --ignore-install snd-cmipci 
    && { /sbin/modprobe snd-pcm-oss; /bin/true; }
    
    options snd_bt87x enable=1
    
    #alias sound-slot-0 snd-intel8x0
    alias sound-slot-0 snd-cmipci
    alias sound-slot-1 snd_bt87x
    
    # USB
    
    install usb-interface /sbin/modprobe uhci-hcd; /sbin/modprobe ehci-hcd; /bin/true
    
    # Tarjeta TV
    
    options bttv radio=0 card=39 tuner=2 gbuffers=8
    
    # Kernel Multimedia
    
    options realtime any=1 mlock=0 gid=500
    
    # Disco SATA
    
    install scsi_hostadapter /sbin/modprobe ata_piix; /sbin/modprobe ahci; /bin/true
    
    # Desactivar ipv6
    alias net-pf-10 off
    alias ipv6 off
    ```
    
      
    
2.  Agregar "net.ipv4.tcp\_default\_win\_scale=0" a /etc/sysctl.conf así:  
    
    **Código :**
    
    ```
    # Kernel sysctl configuration file for Mandriva Linux
    #
    # For binary values, 0 is disabled, 1 is enabled.  See sysctl(8) and
    # sysctl.conf(5) for more details.
    
    # Disables IP dynaddr
    net.ipv4.ip_dynaddr=0
    # Disable ECN
    net.ipv4.tcp_ecn=0
    # Controls source route verification
    net.ipv4.conf.default.rp_filter=1
    
    # Do not accept source routing
    net.ipv4.conf.default.accept_source_route=0
    
    # Controls the System Request debugging functionality of the kernel
    #kernel.sysrq=0
    
    # Controls whether core dumps will append the PID to the core filename.
    # Useful for debugging multi-threaded applications.
    kernel.core_uses_pid=1
    
    # Controls the use of TCP syncookies
    net.ipv4.tcp_syncookies=1
    
    # If you set this variable to 1 then cd tray will close automatically when the 
    # cd drive is being accessed.
    # Setting this to 1 is not advised when supermount is enabled
    # (as it has been known to cause problems)
    dev.cdrom.autoclose=1
    # removed to fix some digital extraction problems 
    # dev.cdrom.check_media=1
    
    # to be able to eject via the device eject button (magicdev)
    dev.cdrom.lock=0
    net.ipv4.icmp_ignore_bogus_error_responses=1
    net.ipv4.conf.all.rp_filter=1
    net.ipv4.icmp_echo_ignore_broadcasts=1
    net.ipv4.icmp_echo_ignore_all=1
    net.ipv4.conf.all.log_martians=1
    kernel.sysrq=0
    #reparar error de wiki
    #net.ipv4.tcp_window_scaling=0
    #Desactivar ipv6
    net.ipv4.tcp_default_win_scale=0
    ```
    
      
    
3.  Agregar "option timeout:1" a /etc/resolv.conf así:  
    
    **Código :**
    
    ```
    nameserver 192.94.163.152
    nameserver 195.130.89.210
    option timeout:1
    ```
    
      
    
4.  Agregar "NETWORKING\_IPV6=no" a /etc/sysconfig/network así:  
    
    **Código :**
    
    ```
    NETWORKING=yes
    HOSTNAME=Mandriva2007
    NETWORKING_IPV6=no
    ```
    
      
    

  

### Opcional

  

*   Vea bug [#27073.](http://qa.mandriva.com/show_bug.cgi?id=27073) Si ésto no soluciona el problema, hay otra posibilidad. Muchas distribuciones Linux, incluyendo Mandriva, facilitan una característica del kernel llamada incremento progresivo de ventana TCP. Ésto es útil para incrementar la velocidad de las transferencias sobre conexiones con un gran ancho de banda. Sin embargo, los valores por defecto para el escalado de la ventana TCP se cambiarion en el kernel 2.6.17, lo que parece causar un rendimiento de la red muy pobre para algunos usuarios en algunos sitios de Internet. Para ver si el incremento progresivo de la ventana TCP es el problema, puede deshabilitarlo con este mandato:  
    
    **Código :**
    
    ```
    sysctl -w net.ipv4.tcp_window_scaling=0
    ```
    
      
    Si esto resuelve el problema, puede hacer que el cambio sea permanente añadiendo esta línea en el archivo /etc/sysctl.conf :  
    
    **Código :**
    
    ```
    net.ipv4.tcp_window_scaling=0
    ```
    
      
    Esto deshabilitará el incremento progresivo de ventana TCP en cada arranque. Si usa un gran ancho de banda en su red - por ejemplo, normalmente transfiere archivos grandes sobre redes locales de 100 Mbit o 1 Gbit - puede experimentar que al deshabilitar el incremento progresivo de ventana TCP provoque un rendimiento más lento sobre estas conexiones. En este caso, debería intentar restablecer los valores por defecto anteriores a 2.6.17, en lugar de deshabilitar por completo el incremento progresivo de ventana TCP. Para hacerlo, añada la siguiente línea a /etc/sysctl.conf , en vez de (y no además de) la sugerida anteriormente:  
    
    **Código :**
    
    ```
    net.ipv4.tcp_rmem=4096 87380 174760
    ```
    
      
    Esto cambiará la configuración por defecto para el incremento progresivo de la ventana TCP en cada arranque.  
      
    [Tomado de las Erratas de Mandriva 2007](http://qa.mandriva.com/twiki/bin/view/Main/MandrivaLinux2007ErrataEs#Respuesta_lenta_en_Internet_espe)

Últimamente había tenido problemas de velocidad con los DNS y no me aclaraba qué era. Con esto la navegación ha mejorado notablemente.  
  
Otra opción es desactivar el ipv6 en Firefox o navegadores con el motor Gecko:  
  
En about:config buscar la cadena de texto que dice "network.dns.disableIPv6" y colocarle el valor "true".  
  
Fuentes:  
[http://lwn.net](http://lwn.net/Articles/92727/)  
[http://www.linuxquestions.org](http://www.linuxquestions.org/questions/showthread.php?p=2216752#post2216752)  
[http://www.linuxforums.org](http://www.linuxforums.org/forum/linux-networking/54610-slow-connection-internet.html)  
[http://blogdrake.net](http://blogdrake.net/node/6713)  
[http://qa.mandriva.com](http://qa.mandriva.com/twiki/bin/view/Main/MandrivaLinux2007ErrataEs#Respuesta_lenta_en_Internet_espe)  
  
¡Listo!  
  
Si tienes problemas y no sabes donde preguntar en [BlogDRAKE](http://blogdrake.net) hay soporte para Mandriva Linux