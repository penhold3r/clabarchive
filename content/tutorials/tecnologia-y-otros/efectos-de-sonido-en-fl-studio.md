---
title: "Efectos de sonido en FL Studio"
author: RattaMono
date: 2009-08-10
category: tecnologia-y-otros
categoryName: "Tecnologia y otros"
views: 241878
originalUrl: https://www.cristalab.com/tutoriales/efectos-de-sonido-en-fl-studio-c268l/
---

Hay muchos tipos de efectos de sonido en FL Studio (antiguo Fruity Loops). En este tutorial veremos los efectos de audio Delay, Reeverb, Flanger, Phaser, Chorus, Compressor, Clipper, Fast Distortion y Vocoder.

Los efectos de audio cumples diversas funciones & los hay por montones. Desde masterizar una canción hasta hacer 'hablar' una guitarra; imitar una habitación, un eco, la voz a través de un teléfono. En fin, un millón de posibilidades.

Aquí les dejo una pequeña explicación a 9 efectos, con los cuales podrán multiplicar el provecho que le saquen a su música.

Recomiendo haber leído previamente [los conceptos básicos del FL Studio](https://www.cristalab.com/tips/fl-studio-conceptos-basicos-i-c66544l/)  

## Retraso

![Delay](http://l4c.me/uploads/delay-fl-studio-1248969569_full550.png)

Mejor conocido como **delay** este es un efecto muy común que vio su auge en la [música psicodélica](https://es.wikipedia.org/wiki/M%C3%BAsica_psicod%C3%A9lica). Básicamente genera un eco, técnicamente copia la señal original y la repite varias veces de acuerdo a los parámetros que se le asignen.

_El efecto 'Fruity Delay 2' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **Input Pan**: Regula el balance de la señal entrante.  
    
*   **Input Vol**: Regula el volumen de la señal entrante.  
    
*   **Normal**: Mantiene el balance de la señal en los ecos.  
    
*   **Inverted**: Invierte el balance (Si la señal entrante suena en el auricular izquierdo los ecos suenan en el derecha)  
    
*   **Ping Pong**: 'Juega' con el balance cambiándolo de lado a lado.  
    
*   **Feedback Vol**: Regula el volumen de los ecos.  
    
*   **Feedback Cut**: Realiza un corte en la frecuencia de los ecos.  
    
*   **Time**: Determina el tiempo entre eco y eco.  
    
*   **Ofs**: Asincroniza los ecos, hacia el canal izquierdo o el derecho.  
    
*   **Dry Vol**: 'Dry' _(seco en inglés)_ es la señal entrante, sin procesar. 'Wet' _(mojado en inglés)_ es la señal procesada, mientras mas 'mojada' la mezcla, el efecto tendrá mayor volumen.  
    

[1983](http://listen.grooveshark.com/#/song/1983/332635), la voz de jimi en este tema muestra un ejemplo de **delay**.  

## Reverberancia

![Reeverb](http://l4c.me/uploads/reeverb-1248969686_full550.png)

Físicamente es el efecto que se produce cuando el sonido rebota a menos de 8,5 metros, sumándose a la onda original. Con el podríamos imitar una habitación acústicamente. Es un efecto extremadamente usado ya que le da calidez y cuerpo al sonido.

_El efecto 'Fruity Reeverb 2' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **H. CUT - L. CUT**: Generan un corte en la frecuencias, alta y baja respectivamente  
    
*   **DEL**: Regula el tiempo entre que suena la señal seca y el primer 'eco'.  
    
*   **SIZE**: Regula el tamaño de una supuesta habitación, en otras palabras, sería el tiempo de sepraración.  
    
*   **DIFF**: Controla la difusión, con una difusión alta la reverberancia se vuelve un ruido, se hace **difusa**.  
    
*   **BASS**: Potencia el bajo de la reverberancia.  
    
*   **CROSS**: Regula en que frecuencia el bajo debe potenciarse con el parámetro anterior.  
    
*   **DEC**: Es el tiempo que se demora en desparecer la señal procesada (mojada).  
    
*   **DAMP**: Regula las frecuencias altas del eco.  
    
*   **DRY**: Ajusta el volumen de la señal original.  
    
*   **ER**: Ajusta el volument de los primeros 'ecos'.  
    
*   **WET**: Ajusta el volumen de la señal procesada, los 'ecos'.  
    
*   **SEP**: Controla la separación del campo estéreo.  
    

El Padre habla en la iglesia, mientras su voz retumba en los muros... pura **reverberancia**.  

## Flanger

![Flanger](http://l4c.me/uploads/flanger-1248969638_full550.png)

Por un lado es parecido a un reeverb, pero por otro corta las frecuencias a las ondas resultantes oscilando en forma sinusoidal. Tiene hijos, como el [Leslie](https://en.wikipedia.org/wiki/Leslie_speaker) o parientes mas lejanos como el [Wah-Wah](https://es.wikipedia.org/wiki/Wah-wah).

_El efecto 'Fruity Flanger' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **Delay**: Regula el retardo de la señal producida por el flanger.  
    
*   **Depth**: Determina la amplitud de la onda.  
    
*   **Rate**: Modifica el ritmo (frecuencia) de la onda. Puede ir desde 0 a 5[Hz](https://es.wikipedia.org/wiki/Hercios).  
    
*   **Phase**: Controla la sincronización stereo. Tanto en 0º como en 360º los canales izquierdo y derecho estarán sincronizados, en cambio en 180º, mientras el canal izquierdo tenga la máxima amplitud, el derecho tendrá la mínima.
*   **Damp**: Disminuye las frecuencias altas en la señal procesada. Si se sitúa en 1 (valor máximo) inhibe el efecto.  
    
*   **Shape**: Determina si la onda es [sinusoidal](https://es.wikipedia.org/wiki/Onda_senoidal) (sin) o [triangular](https://es.wikipedia.org/wiki/Onda_triangular) (tri).  
    
*   **Feed**: Regula el [feedback](https://es.wikipedia.org/wiki/Realimentaci%F3n). En otras palabras, cuanta de la señal procesada vuelve a procesar el flanger, en valores altos, producirá un acople o 'pitido'.  
    
*   **Invert Feedback - Invert Wet**: Son la base del sonido de un flanger, apagados el flanger parece mas un chorus. Con Invert Wet invertimos la señal procesada, con Invert Feedback invertimos la señal limpia que entra por el feedback.  
    
*   **Dry - Wet**: Explicado más arriba, en el efecto delay ![:)](/images/smiles/icon_happy.gif)  
    
*   **Cross**: Atenúa las diferencias de volumen entre los canales estéreo.  
    

En los solos de Tom Morello se pueden [escuchar sus virtudes](http://listen.grooveshark.com/#/song/Show_Me_How_to_Live/21868235).  

## Phaser

![Phaser](http://l4c.me/uploads/phaser-1248969650_full550.png)

Primo del flanger, cumple su misma función sumándole una variación de fase a la señal entrante. En buen romance, duplica la señal, una la mantiene, la otra la filtra y la modula, ondulando su frecuencia.

_El efecto 'Fruity Phaser' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **Sweep Frequency**: Regula la frecuencia de la onda. Esta relacionado con el parámetro Frecuency Range, ya que si el valor es 'large', el control Sweep Frequency variará frecuencias entre 0 y 10Hz, en cambio si es 'small' las frecuencias serán entre 0 y 2Hz.  
    
*   **Min and Max Depth**: Establecen la amplitud de la onda, haciendo que varíe entre estos valores.  
    
*   **Frequency range**: Sets the frequency range using for the Sweep Frequency parameter.  
    
*   **Stereo**: Igual que en el flanger, 0º y 360º son sincronizados mientras que 180º es en relación inversa.  
    
*   **Stages**: Los [all-pass filter](https://en.wikipedia.org/wiki/All-pass_filter) son llamados en este efecto 'etapas' (stages). A mayor número de stages el efecto se muestra mas y más profundo.  
    
*   **Feedback**: Determina cuando de la señal entrante pasa al efecto.  
    
*   **Out Gain**: Añade ganancia a la señal producida. Útil cuando es muy bajo el volumen de la señal.

La guitarra de [Bohemian Rhapsody](http://listen.grooveshark.com/#/song/Bohemian_Rhapsody/25318) muestra los sonidos únicos que se pueden conseguir con un **phaser**.  

## Coro

![Chorus](http://l4c.me/uploads/chorus-1249071365_full550.png)

El coro, mas conocido como **chorus**, multiplica la señal dejando una limpia y añadiéndole a las otra un [vibrato](https://es.wikipedia.org/wiki/Vibrato). Se escuchan mas voces al unísono que ondulan mientras una se mantiene.

_El efecto 'Fruity Chorus' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **Delay**: Determina el retraso (delay) del efecto. Va en relación con el Depth.  
    
*   **Depth**: Controla la modulación del delay, la profundidad del mismo.  
    
*   **Stereo**: Al 0º y 360º los canales estéreo estarán sincronizados. En 180º irán en proporción inversa.  
    
*   **LFO Freq**: Regula la frecuencia de onda del vibrato.  
    
*   **LFO Wave**: Waveform of the LFO. Multi-sine is a mix of a normal sine wave and one three times its speed.  
    
*   **Cross Type**: Define si procesa las altas (HP) o las bajas (LP) frecuencias. Se relaciona con Cross Cutoff.  
    
*   **Cross Cutoff**: Regula el límite entre baja y alta frecuencia. Se relaciona con Cross Type.  
    
*   **Wet Only**: Elimina la señal entrante dejando sólo el sonido procesado.  
    

¿Conocen una guitarra de 12 cuerdas? Ese es un ejemplo físico de un **coro**. Ahora si quieren un ejemplo digital, escuchen la voz de [Bohemian Rhapsody](http://listen.grooveshark.com/#/song/Bohemian_Rhapsody/25318).  

## Compresor

![Compressor](http://l4c.me/uploads/compressor-1249078293_full550.png)

El compresor busca nivelar las [diferencias de volumen](https://es.wikipedia.org/wiki/Margen_din%E1mico) de la señal.  
_El efecto 'Fruity Compressor' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **Threshold**: Define el nivel en el cual el compresor empieza actuar. A mayor threshold, mayor parte de la señal pasará por el efecto.  
    
*   **Ratio**: Es la proporción de entrada-salida. 4:1 significa si se supera la barrera del threshold en 4[dB](https://es.wikipedia.org/wiki/Decibelio), la salida de la misma será de uno decibelios; o si se supera en 16dB, la salida sería de 4dB.  
    
*   **Gain**: Añade ganancia a la señal procesada, logrando una mayor amplitud general.  
    
*   **Attack**: Tiempo que se demora el compresor en amplificar una señal de bajo volumen  
    
*   **Release**: Tiempo que se demora el compresor en atenuar una señal de alto volumen  
    
*   **Type**: Controla la 'suavidad' del compresor al actuar. A menos dB la compresión es mas rápida al momento de superar el threshold. Posee 8 posiciones:  
    1.  **Hard**: 0dB  
        
    2.  **Medium**: 6dB  
        
    3.  **Vintage**: 7dB  
        
    4.  **Soft**: 15dB  
        
    5.  **Hard/R**: 0dB + TCR  
        
    6.  **Medium/R**: 6dB + TCR  
        
    7.  **Vintage/R**: 7dB + TCR  
        
    8.  **Soft/R**: 15dB + TCR  
        

**TCR** es un algoritmo que evita cambios rápidos en la compresión.

El tema [Beat Box](https://www.youtube.com/watch?v=2BvOSwDpCo8) de The Art of Noise muestra un beat con mucha **compresión**.  

## Limitador

![Clipper](http://l4c.me/uploads/soft-clipper-1249082329_full550.png)

Cumple la misma función del compresor, solo que este reduce lo muy alto nada mas.

FL Studio 8 dispone del Fruity Soft Clipper y del Fruity Limiter para cumplir esta función. El Fruity Limiter es mucho más completo pero su principal función es comprimir la señal, ya que trae incluido un compresor.

_El efecto 'Fruity Soft Clipper' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **THRES**: Es el threshold, el límite en el cual el limitador actúa.  
    
*   **POST**: Es el volumen luego de que se aplica el limitador.  
    

## Distorsión

![Fast Dist](http://l4c.me/uploads/distorsion-1248969600_full550.png)

La distorsión es EL efecto. Sin ella el rock y sus derivados no tendrían sentido. La **distorsión** es la introducción de armónicos y subarmónicos que no existían en la señal original.

_El efecto 'Fruity Fast Dist'' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **PRE**: Es un pre-amplificador. Amplifica la señal 'limpia', sin distorsionar.  
    
*   **THRES**: Selecciona la frecuencia a distorsionar. Mientras mayor threshold más serán las frecuencias distorsionadas.  
    
*   **A/B switch**: Selecciona el tipo de distorsión.  
    
*   **MIX**: Maneja si sale la señal limpia (dry) o distorsionada (wet).  
    
*   **POST**: Amplifica la señal una vez distorsionada  
    

## Vocodificador

![Vocoder](http://l4c.me/uploads/vocoder-1248969712_full550.png)

_One more time_... ![:music:](/images/smiles/icon_music.gif) ¿Siempre se preguntaron como Daft Punk hacía esas [voces](http://listen.grooveshark.com/#/song/One_More_Time/27332) de [robot](http://listen.grooveshark.com/#/song/Television_Rules_The_Nation_Crescendolls/5222051)? Aquí esta la respuesta. El vocodificador, o vocoder, mezcla dos señales de audio, usando el [espectro de frecuencias](https://en.wikipedia.org/wiki/Frequency_spectrum) de una para [modular](https://es.wikipedia.org/wiki/Modulaci%F3n) a otra.

_El efecto 'Fruity Vocoder' de **FL Studio 8** tiene los siguientes parámetros:_  

*   **Min**: Límite de mínima frecuencia para el vocoder.  
    
*   **Max**: Límite de máxima frecuencia para el vocoder. Por lógica el vocoder juega entre los valores Min y Max.  
    
*   **Scale**: Ajusta la escala de frecuencia. La escala de frecuencia es  
    
*   **INV**: Invierte las frecuencias del modulador.  
    
*   **BW**: Ajusta los filtros para el carrier. A menor valor, utiliza menos frecuencias, a mayores valores, aumenta el ancho de frecuencias que permite.  
    
*   **Attack**: Ajusta cuanto se demora en alcanzar su amplitud máxima, una especie de 'fade-in'  
    
*   **Decay**: Ajusta cuanto se demora en llegar a 0dB, un 'fade-out'  
    

El uso de este plugin es distinto a los anteriores. Para usarlo hay que tener 3 Insert Channel en el mixer. En uno va el modulator (voz), en el segundo el carrier. El primero con el balance 100% a la izquierda, mientras que el segundo 100% a la derecha. Ambos dirijidos solo hacia el tercer canal que es donde esta el **vocoder**.

En el tema [Me Estas Tentando](http://listen.grooveshark.com/#/song/Me_Estas_Tentando/21230286) de Wisin & Yandel. La intro y algunas partes de Yandel usan un vocoder.