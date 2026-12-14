# Portafolio web

Plantilla estática en HTML, CSS y JavaScript. No necesita instalar nada.

## Qué editar

1. `js/datos.js`: tu nombre, resumen, tecnologías, contacto y la lista `PROYECTOS`.
2. `assets/img/`: coloca las capturas de tus proyectos (recomendado 1600x1000 px, formato .png o .jpg).
3. En cada proyecto de `PROYECTOS`, apunta `imagen` a tu archivo, por ejemplo `assets/img/mi-proyecto.png`. Si lo dejas vacío se muestra un marcador con las iniciales. Para varias capturas usa `imagenes: [{ src: "assets/img/a.webp", texto: "Descripción" }]` y la tarjeta abrirá un visor con flechas.

## Probar en tu equipo

Abre `index.html` en el navegador, o usa la extensión Live Server de VS Code.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub. Si lo llamas `tu-usuario.github.io`, la página queda en `https://tu-usuario.github.io`.
2. Sube todo el contenido de esta carpeta a la rama `main`:

   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/tu-usuario/tu-repositorio.git
   git push -u origin main

3. En GitHub entra a Settings, luego Pages. En Source elige Deploy from a branch, rama `main`, carpeta `/ (root)` y guarda.
4. Espera uno o dos minutos y abre el enlace que aparece en esa pantalla.
