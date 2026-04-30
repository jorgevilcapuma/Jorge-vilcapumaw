# ASE252S2_T05_wp

# Tuta Wayta - Sitio Web

Proyecto Flask para el sitio web de Tuta Wayta, empresa de pitahaya organica peruana.

## Estructura

```text
tuta_wayta_full/
|- app.py
|- package.json
|- README.md
|- sitemap.xml
|- static/
|  |- css/
|  |  |- style.css
|  |- js/
|  |  |- main.js
|  |- img/
|- templates/
|  |- base.html
|  |- index.html
|  |- productos.html
|  |- nosotros.html
|  |- detalles.html
|  |- contacto.html
```

## Requisitos

- Python 3.10+
- pip

## Instalacion y uso

```bash
pip install flask flask-mail
python app.py
```

Abrir en navegador:

```text
http://localhost:5000
```

## Rutas

| Ruta | Vista |
|------|-------|
| / | index.html |
| /productos | productos.html |
| /nosotros | nosotros.html |
| /detalles | detalles.html |
| /contacto | contacto.html |

## Sitemap

El archivo `sitemap.xml` esta incluido en la raiz del proyecto.
