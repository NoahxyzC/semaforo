# Semáforo

Un semáforo de colores que te dice qué hacer en cada momento del día
(trabajar, descansar, comer, ocio, dormir) y te avisa en voz alta antes de cada cambio.

Funciona en el celular y en la computadora, sin cuentas y sin servidor:
cada persona arma su rutina y queda guardada en su propio dispositivo.

## Qué tiene

- Pantalla del color del momento, con pictograma, anillo de progreso y agenda del día.
- Avisos con voz (con tu nombre), sonido suave, notificaciones y vibración.
- Rutinas distintas según el día de la semana.
- Audios grabados por vos para cada color.
- Registro de bloques cumplidos, porcentaje semanal y racha.
- Compartir rutinas con un enlace o un código (sirve también como copia de seguridad).
- Se instala como app (Chrome, Edge, Android, iPhone) y funciona sin internet.
- Programa para Windows en `descargas/Semaforo.exe`.

## Publicarlo con GitHub Pages

1. Subí todos estos archivos a un repositorio (por ejemplo `semaforo`).
2. En el repositorio: **Settings → Pages**.
3. En "Build and deployment", elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)`, y guardá.
4. En uno o dos minutos queda en `https://TU-USUARIO.github.io/semaforo/`.

Cuando cambies algo, subí el archivo nuevo y cambiá `VERSION` en `sw.js`
para que los dispositivos que ya la tienen instalada reciban la mejora.
