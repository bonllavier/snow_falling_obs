# Nieve para thendofwar ❄

Capa transparente de nieve para la cámara de Twitch. Funciona con Canvas 2D, sin instalar dependencias ni descargar imágenes. La nieve cae suavemente hacia la derecha y ocupa toda la fuente.

## Publicar en GitHub Pages

1. Crea un repositorio público, por ejemplo `snow_falling_project`. Sube el contenido de esta carpeta a la raíz de la rama `main`. Comprueba que `index.html` esté en la raíz junto con `style.css`, `snow.js` y `preview.js`.
2. En **Settings → Pages → Build and deployment**, elige **Deploy from a branch**, selecciona **main** y **/(root)** y guarda con **Save**.
3. Cuando termine el despliegue, abre la dirección que muestra Pages y añade `?panel=1` al final. Ejemplo con un usuario ficticio:

   `https://usuario.github.io/snow_falling_project/?panel=1`

Consulta la [guía de publicación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Probar con fondo negro

Pulsa **Restaurar valores por defecto** debajo del título para recuperar los ajustes iniciales de ambas pestañas y el fondo negro. Para aplicar esos valores en OBS, vuelve a copiar el enlace.

Abre `?panel=1` para ver la nieve sobre negro. En **Fondo de prueba** puedes alternar entre negro y paisaje. En **Efectos** puedes bajar la opacidad del fondo para probar el contraste. El enlace de OBS excluye ambos ajustes.

En **Nieve**, la opacidad de la escena atenúa toda la capa de nieve, incluidos los destellos. No modifica la cámara. En **Efectos**, la opacidad de los copos ajusta su visibilidad individual y también influye en sus reflejos. Para ocultar la nieve por completo usa `escena=0`.

## Configurar en OBS Studio

1. Abre el configurador en tu navegador. Ajusta los controles y pulsa **Copiar enlace para OBS**. Si el navegador bloquea el portapapeles, copia el texto seleccionado. El paisaje, el panel y la pausa solo sirven para la vista previa.
2. En la escena, ve a **Fuentes → + → Navegador**. Deja desmarcado **Archivo local** y pega el enlace en **URL**.
3. Usa el ancho y alto de tu cámara, por ejemplo 1920 × 1080. Coloca la fuente encima de la cámara y ajusta su posición y tamaño al mismo rectángulo. Para cubrir toda la escena, usa las dimensiones del lienzo.
4. Para ahorrar recursos, prueba 30 FPS y activa la opción de apagar la fuente cuando no sea visible. Si eliges 60 FPS en el enlace, revisa también el límite de FPS de la [fuente Navegador de OBS](https://obsproject.com/kb/browser-source).
5. Para actualizar una escena, pega el nuevo enlace en las propiedades de la fuente. Puedes recuperar el configurador añadiendo `&panel=1` al enlace copiado.

Si ves el fondo de prueba en directo, revisa que la URL de OBS no incluya `panel=1`. En una pestaña normal el fondo transparente puede verse blanco. En OBS conserva el CSS predeterminado y verifica la transparencia con la cámara encendida.

## Parámetros

Usa `?` antes del primer parámetro y `&` entre los siguientes. Respeta las mayúsculas de la tabla. Los porcentajes se escriben sin el signo %.

| Parámetro | Valores | Inicial | Efecto |
| --- | --- | --- | --- |
| panel | 0 o 1 | 0 | 1 abre el configurador |
| fondo | negro o paisaje | negro | Solo en la vista previa |
| fondoOpacidad | 0 a 100 | 100 | Opacidad del fondo de prueba |
| densidad | 10 a 250 | 100 | Cantidad relativa de copos |
| tamano | 40 a 250 | 100 | Tamaño relativo |
| velocidad | 10 a 200 | 75 | Ritmo de la animación |
| viento | −100 a 100 | 35 | Negativo hacia la izquierda, cero sin viento dominante |
| escena | 0 a 100 | 100 | Opacidad de toda la capa de nieve |
| opacidad | 0 a 100 | 90 | Visibilidad individual de los copos |
| cristales | 0 a 100 | 18 | Porcentaje de copos medianos y grandes con seis puntas. Los pequeños siguen redondos. |
| balanceo | 0 a 200 | 100 | Oscilación lateral adicional al viento |
| desenfoque | 0 a 100 | 35 | Aumenta la proporción de copos difusos |
| centelleo | 0 a 100 | 16 | Variación de luz blanca de cada copo |
| halo | 25 a 200 | 100 | Tamaño del resplandor de color cuando hay destellos |
| brillo | 0 a 100 | 45 | Intensidad de los destellos, 0 los apaga |
| fps | 15, 24, 30 o 60 | 30 | Límite de fotogramas por segundo |

Prueba estos ajustes después de la barra final de la página.

- Prueba sobre negro → `?panel=1&fondo=negro&escena=80&brillo=70&halo=130`
- Cámara pequeña y discreta → `?densidad=55&velocidad=60&opacidad=70&fps=24`
- Nieve blanca hacia la izquierda → `?viento=-40&brillo=0`
- Configurador con reflejos más intensos → `?panel=1&brillo=85&tamano=125`

## Probar antes de publicar

Abre [el configurador local](index.html?panel=1) desde el explorador usando el archivo index.html y añadiendo `?panel=1` en el navegador. Para probar también la actualización de la dirección, ejecuta desde esta carpeta:

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Abre [la vista previa](http://127.0.0.1:8000/?panel=1). Un enlace local solo sirve en el mismo equipo y requiere mantener el servidor activo si usas HTTP. Para compartir la capa con otra persona, copia el enlace desde la versión publicada.

### XAMPP en Linux

Con Apache activo y la ruta local configurada, abre el [configurador](http://localhost/snow_falling_project/?panel=1) o la [capa para OBS](http://localhost/snow_falling_project/). Los enlaces con localhost solo funcionan en el equipo que ejecuta Apache.

En esta instalación, `/opt/lampp/htdocs/snow_falling_project/` contiene enlaces simbólicos a index.html, snow.js, preview.js y style.css. Edita los originales y recarga la página. Si mueves la carpeta del proyecto o agregas recursos, actualiza los enlaces. El archivo .htaccess local limita el acceso al equipo y desactiva el listado de archivos.
