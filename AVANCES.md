# Bitácora

## 2026-12-13 · Primera versión

Se separó el proyecto del curso de música. Se implementaron la capa transparente, el configurador con paisaje nocturno, los enlaces por URL, la pausa de vista previa y el restablecimiento de valores.

### Rendimiento

La capa reutiliza tres texturas de 64 × 64 y recicla los copos al salir de pantalla. Con los valores iniciales calcula 310 partículas a 1920 × 1080 y limita el total a 1000. El lienzo interno se limita a unos 2,6 millones de píxeles y 4096 por lado, por lo que puede verse más suave en 4K. El bucle usa requestAnimationFrame, limita los dibujos a 30 FPS por defecto y se detiene al ocultar la pestaña.

### Comprobaciones realizadas

- Node verificó la sintaxis de snow.js y preview.js.
- Chromium sin interfaz mostró el panel a 1366 × 768 y a 390 × 844. En la vista móvil se verificaron viento hacia la izquierda de 75 % y 24 FPS desde la URL.
- En una captura de Chromium a 1920 × 1080 con fondo transparente y sin panel, el canal alfa tuvo mínimo 0 y máximo aproximado 0,85. Hay fondo totalmente transparente y partículas visibles.

### Pendientes de validación

- Publicar en la cuenta de GitHub elegida por el propietario y probar el portapapeles en el dominio HTTPS.
- Comprobar la composición con cámara en OBS y medir CPU, GPU y memoria durante un directo en el equipo de destino. Todavía no hay mediciones de consumo sostenido.

## 2026-12-13 · Fondos y efectos

- La vista previa abre en negro y permite alternar con el paisaje. El fondo negro usa un lienzo de 1 × 1 con fondo CSS. Ambos fondos tienen opacidad ajustable y se excluyen del enlace de OBS.
- Se añadieron opacidad global, balanceo, proporción de copos desenfocados, centelleo blanco y tamaño del halo. Los controles se agrupan en Nieve y Efectos.
- Chromium mostró el fondo negro en escritorio y móvil. Una prueba de interacción verificó cambio de fondo, opacidades independientes, pausa, reanudación, reinicio y URL generada para OBS. A 1920 × 1080 con escena=50 y fondo=negro sin panel, la captura mantuvo el fondo transparente con alfa máximo aproximado de 0,46.

## 2026-12-14 · XAMPP local

Apache sirve los cuatro archivos web por enlaces simbólicos en http://localhost/snow_falling_project/ con acceso local. Se comprobó que ambas URL y los recursos coinciden con los originales, que README.md devuelve 404 y que Chromium ejecuta el configurador.

## 2026-12-14 · Restauración de ajustes

Se sustituyó el icono de reinicio por un botón con texto y confirmación. Chromium verificó en XAMPP que los 14 ajustes del panel y la URL recuperan sus valores iniciales.

## 2026-12-14 · Copos de seis puntas

Se añadieron tres texturas reutilizables de 24 × 24 con ramas y orientaciones distintas. El control «Copos de seis puntas» en Efectos aplica por defecto a un 18 % de los copos con tamaño base de al menos 8. Se mantiene su escala y se atenúa su opacidad. Con cristales=0 se recupera la nieve original. Se revisaron capturas de Chromium a 1920 × 1080 sobre negro con el valor inicial y con cristales=100.
