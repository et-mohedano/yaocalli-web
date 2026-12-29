# Prompt: video de perfil, Observatorio Yaocalli

Produce un video vertical de entre 1 minuto y 1 minuto y medio, según la duración que marque la ficha, a partir de la ficha que te indique (`NN-nombre/insumo-nombre.md`, en esta carpeta). La ficha manda en guion, tiempos y datos.

## Entrega

- MP4 H.264, 1080 × 1920, 30 fps, con audio AAC. Guárdalo en `videos/salida/<slug>.mp4`, fuera de git.
- Portada PNG de 1080 × 1920 y subtítulos `.srt`.
- Usa Remotion en un proyecto aparte (`videos/remotion/`), con una sola composición que reciba los datos de cada ficha. Así los 15 videos comparten diseño.

## Marca

- **Logo:** `public/images/marca/yaocalli-simbolo.svg` con la palabra "Yaocalli" en Alegreya 700. Sobre fondo oscuro, el muro va en `#EFE9DE` y la escalinata en `#C98F72`.
- Ponlo pequeño arriba a la izquierda todo el video y grande en el cierre. Deja libre a su alrededor un sexto de su altura. Conserva su forma y proporción.
- **Colores:** obsidiana `#14110F` (fondo), cal `#EFE9DE` (texto), barro `#8C4A2F` y `#C98F72` (acento), jade `#3F6B5A` y `#7FA593` (gráficas).
- **Tipografía:** Alegreya para nombres y títulos, Alegreya Sans para datos y subtítulos. Mínimo 44 px.
- Usa la paleta de Yaocalli, sin logos ni colores de partidos en los gráficos.

## Animación

- **Foto:** entra con una máscara que se abre como la escalinata del logo y un acercamiento lento de 100 a 106%. Si mide menos de 800 px, muéstrala en un marco de 480 px de ancho como máximo.
- **Mapa y silueta:** trazos reales de `src/data/hidalgo-municipios.json` (`path` de cada municipio). El contorno se dibuja y luego se rellena.
- **Trayectoria:** línea de tiempo vertical. Cada hito aparece cuando la voz lo menciona.
- **Gráficas:** contador de población y barras por edad que crecen desde cero, con su valor escrito y la fuente al pie.
- **Recurso propio:** la escena 1 de cada ficha describe un dibujo en trazo lineal que distingue ese video.
- Transiciones de 12 a 18 cuadros, con salida suave. Algo se mueve en pantalla al menos cada 3 segundos.
- Deja libres los 250 px de arriba y los 340 px de abajo, donde las redes ponen sus botones.

## Audio

- Voz en off en español de México, tono informativo y sereno. Lee el guion tal cual.
- Si falta una voz disponible, entrega el video con subtítulos y música, y avísame.
- Música instrumental discreta con licencia de uso, 18 dB por debajo de la voz.
- Subtítulos quemados, dos líneas como máximo.

## Reglas de contenido

- Usa solo los datos de la ficha. Si falta uno, pregúntame.
- Muestra a la persona solo con su foto real, con recorte y encuadre. Deja intactos su rostro, su ropa y el lugar, y evita clonar su voz o animar su cara.
- Mantén el crédito de la foto visible mientras aparece.
- Tono neutral: sin adjetivos sobre la persona, sin pronóstico y sin llamado al voto.
- En la escena 5 debe leerse: "Un registro aprobado no equivale a una candidatura".
- En el cierre incluye: "Corte: 23 de diciembre de 2026".

## Antes de entregar

1. Extrae un cuadro de cada escena y revisa que el texto quepa, se lea y respete los márgenes.
2. Compara cada nombre, fecha y cifra con la ficha.
3. Confirma la duración con `ffprobe`: entre 45 y 100 segundos, cerca de la que marca la ficha.
4. Dime qué puntos de "Revisar antes de publicar" siguen abiertos.
