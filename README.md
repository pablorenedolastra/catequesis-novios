# Catequesis de novios

Espacio de trabajo para preparar la catequesis mensual de novios, a partir del itinerario *Juntos en Camino +Q2*.

Web pública: https://catequesis.ulpio.app (el enlace antiguo de GitHub Pages redirige ahí)

## Estructura

```
catequesis/            una carpeta por sesión (AAAA-MM-tema): PDF + texto .md
  README.md            calendario de lo que se ha dado
fuentes/
  juntos-en-camino/    INDICE.md con temas, sesiones y páginas del libro
                       (el PDF y su texto solo en local, ver .gitignore)
plantillas/            plantilla-catequesis.md, estructura de una sesión
app/catequesis.html    la app del curso (fuente); sus datos van en el bloque "datos"
scripts/publicar.py    genera dist/ (la web) y la publica en catequesis.ulpio.app
docs/                  enlace antiguo (GitHub Pages): redirección y calendario .ics
CLAUDE.md              contexto y forma de trabajar para Claude
```

## Preparar la siguiente catequesis

1. Elegir tema en [fuentes/juntos-en-camino/INDICE.md](fuentes/juntos-en-camino/INDICE.md).
2. Crear `catequesis/AAAA-MM-tema/` partiendo de [plantillas/plantilla-catequesis.md](plantillas/plantilla-catequesis.md).
3. Añadirla a [catequesis/README.md](catequesis/README.md) y a `realizadas` en los datos de la app.

## Cambiar fechas, casas o quién prepara

1. Editar el bloque `<script type="application/json" id="datos">` de [app/catequesis.html](app/catequesis.html).
2. `python3 scripts/publicar.py`: genera la web y la publica en https://catequesis.ulpio.app (Cloudflare, con la herramienta de `~/PERSONAL/ulpio`).
3. Commit y push de `docs/`: actualiza el calendario de la dirección antigua, al que siguen suscritos los primeros catequistas. Los calendarios se refrescan en unas horas.
