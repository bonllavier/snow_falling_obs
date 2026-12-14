# Contexto del proyecto

Este directorio contiene la capa navideña para thendofwar. Es independiente del curso de teoría musical. Trabaja aquí y lee README.md y AVANCES.md al retomar el proyecto. Usa español para la interfaz y la documentación.

## Criterios de diseño

- Priorizar OBS de escritorio, mantener soporte móvil y ocupar toda el área de la fuente. La URL base siempre debe mostrar exclusivamente nieve sobre transparencia, sin texto, paisaje ni controles.
- Mantener la caída diagonal suave por defecto. Los copos cercanos son más grandes, rápidos y desenfocados. Los lejanos son pequeños y tenues. Evitar que la nevada tape el rostro.
- Referencias visuales aportadas por el usuario: [GIF de nevadas](https://www.animationsoftware7.com/gif/snow/snowfall/) y captura con reflejos multicolor. Los destellos son una licencia artística inspirada en la [refracción en cristales de hielo](https://www.weather.gov/arx/why_halos_sundogs_pillars). Una banda de luz móvil afecta a algunos copos. No se busca reproducir un parhelio físicamente exacto.
- Conservar la distribución estática para GitHub Pages sin compilación ni servicios externos. Evitar filtros costosos y asignaciones por copo en cada fotograma.

## Mapa y mantenimiento

- index.html contiene el canvas y una plantilla inactiva del panel. style.css define la presentación.
- snow.js interpreta la URL, ajusta la resolución y anima las partículas. La tabla fields define nombres, límites y valores predeterminados. fps se valida aparte.
- preview.js solo se carga con panel=1. Reutiliza la configuración de snow.js y genera el enlace limpio. El paisaje se dibuja al iniciar o redimensionar.
- Al cambiar parámetros, conservar los enlaces anteriores, revisar README.md y registrar cambios, pruebas y pendientes en AVANCES.md.
- Verificar en escritorio y móvil la transparencia, el redimensionamiento, la pausa, el reinicio y la copia del enlace sin panel. Probar viento negativo y brillo cero. Distinguir las pruebas de navegador de las pruebas en OBS.

El fondo negro predeterminado, el paisaje y fondoOpacidad son exclusivos de la vista previa. Mantenerlos fuera del enlace para OBS. El parámetro escena controla la opacidad del canvas de nieve completo.
