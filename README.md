# GAMESA+ — Proyecto académico

**Más sabor, más experiencias, más para ti.**

GAMESA+ es una propuesta conceptual de súper app de fidelización, entretenimiento, promociones, recetas y recompensas. Su idea central es convertir la interacción con productos Gamesa en una experiencia digital: registrar códigos, acumular puntos, jugar y descubrir beneficios.

## Público objetivo del proyecto
Jóvenes mexicanos de 18 a 35 años, estudiantes y profesionistas, usuarios de smartphone y redes sociales, consumidores de snacks interesados en promociones, entretenimiento y recompensas.

## Estructura
- `index.html`: estructura y contenido de la página.
- `style.css`: identidad visual y diseño adaptable a computadora y celular.
- `script.js`: interacciones de demostración.
- `img/`: ilustraciones SVG locales para que el sitio no dependa de imágenes externas.

## Abrir en Visual Studio Code
1. Descomprime `GAMESA-PLUS.zip`.
2. Abre Visual Studio Code.
3. Selecciona **File → Open Folder** y abre la carpeta `GAMESA-PLUS`.
4. Abre `index.html`.
5. Si tienes Live Server, haz clic derecho y selecciona **Open with Live Server**. También puedes abrir `index.html` directamente en el navegador.

## Publicar en GitHub Pages
1. Crea un repositorio público llamado `gamesa-plus` en GitHub.
2. Sube el contenido de esta carpeta (no el ZIP): `index.html`, `style.css`, `script.js`, `README.md`, `.nojekyll` y la carpeta `img`.
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, luego guarda.
6. Espera a que GitHub Pages publique el sitio. La dirección aparecerá en esa misma sección.

## Funciones que puedes probar
- Código de demostración `GAMESA123`: suma 50 puntos una sola vez en ese navegador.
- Trivia: suma 30 puntos al responder correctamente (una vez).
- Memoria Gamesa: suma 40 puntos al encontrar las cuatro parejas (una vez).
- Canje de recompensas: descuenta puntos de demostración.
- Recetas desplegables y asistente Gami con respuestas predefinidas.
- Menú adaptable a dispositivos móviles.

## Importante: alcance del prototipo
Este proyecto es una maqueta académica, no una aplicación oficial de Gamesa ni de Cinépolis. El registro de códigos no consulta una base de datos real ni valida empaques; los puntos se guardan localmente en el navegador; el asistente Gami utiliza respuestas programadas y no es una inteligencia artificial conectada; y las recompensas y la colaboración con Cinépolis son propuestas conceptuales, no promociones vigentes ni alianzas oficiales. Para convertirlo en un servicio real se necesitarían autorización de marca, backend, base de datos, seguridad, validación de códigos y acuerdos comerciales.

## Identidad visual
Paleta: amarillo `#FFD52A`, naranja `#F5A623`, rojo `#E53924`, crema `#FFF7E8`, negro `#252525` y blanco. Tipografías: Fredoka y DM Sans (se cargan desde Google Fonts; si no hay conexión se usan fuentes de respaldo).
