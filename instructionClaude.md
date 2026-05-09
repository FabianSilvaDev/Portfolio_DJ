Aquí tienes un prompt detallado para Claude Code, diseñado para crear un portafolio web de DJ con el estilo gótico, moderno y lleno de animaciones que buscas.

He incluido todas las especificaciones técnicas y visuales para que Claude pueda generar un código base sólido y espectacular.

---

### Prompt para Claude Code: Creación de Portafolio Web de DJ (Estilo Gótico Moderno)

**Asunto:** Crear una landing page de portafolio web de una sola página para un DJ, con un estilo estético "Gótico Moderno / Industrial Techno", animaciones avanzadas (GSAP/ScrollTrigger) y un enfoque visual basado en las imágenes proporcionadas.

**Descripción del Proyecto:**
Necesito que generes el código completo (HTML5, CSS3, JavaScript) para una página web de portafolio para un DJ. La estética debe ser oscura, agresiva y elegante, inspirada en la subcultura gótica pero con un toque moderno y digital. La experiencia de usuario debe ser inmersiva y fluida, utilizando animaciones de alto nivel para cautivar al visitante.

**Especificaciones Visuales y de Diseño:**

1. **Paleta de Colores (Gótico Moderno):**
* **Fondo:** Negro absoluto (`#000000`).
* **Acento Principal (Basado en imagen_1.png e imagen_2.png):** Rojo Sangre / Carmesí Profundo (`#8B0000` o similar).
* **Texto:** Blanco Hueso (`#F8F8F2`) o un Gris Muy Claro (`#D1D1D1`).
* **Acentos Secundarios:** Tonos metálicos sutiles o un toque de cian/morado neón muy tenue (como en imagen_0.png) solo para efectos muy específicos.


2. **Tipografía:**
* **Títulos:** Una fuente de estilo gótico o industrial pero legible (ej. *UnifrakturMaguntia* o una serif muy dramática como *Cinzel Decorative*).
* **Cuerpo:** Una fuente sans-serif moderna, limpia y geométrica para contraste (ej. *Inter*, *Montserrat*).


3. **Imagen Central y Enfoque:**
* El diseño debe girar en torno al DJ de las imágenes proporcionadas.
* **Enfoque Principal (imagen_1.png y imagen_2.png):** Recrear visualmente la atmósfera y la vestimenta de estas imágenes. La "chaqueta roja" debe ser un elemento visualmente impactante.
* **Paso de Referencia:** El prompt debe usar estas imágenes para que el diseño capture la esencia del DJ: gótico, con estilo y en su elemento (con la controladora DJ). El DJ de las fotos es el sujeto central.


4. **Secciones de la Página:**
* **Header/Nav:** Minimalista. Logo (un monograma gótico o nombre en fuente gótica), enlaces: `[INICIO]`, `[MÚSICA]`, `[GALERÍA]`, `[RESERVAS]`.
* **Hero Section (Inicio):** El foco principal. El DJ de imagen_1.png con su chaqueta roja y controladora, en un plano dramático. Texto de título animado: "[NOMBRE DEL DJ]". Subtítulo: "INDUSTRIAL TECHNO | GOTHIC BEATS". Un botón de llamado a la acción (CTA) con estilo gótico: "[ESCUCHAR AHORA]".
* **Sección de Música:** Un reproductor de audio customizado o enlaces a sets de SoundCloud/Spotify incrustados con un estilo visual gótico.
* **Sección de Galería:** Usar las imágenes proporcionadas en un diseño tipo grilla minimalista. Al hacer scroll, las imágenes deben animarse.
* **Sección de Reservas (Contacto):** Un formulario de contacto minimalista con un fondo texturizado gótico sutil.



**Requerimientos Técnicos y de Animación (Crucial):**

1. **Librerías Obligatorias:**
* **GSAP (GreenSock Animation Platform)** para todas las animaciones principales.
* **ScrollTrigger (GSAP)** para animaciones basadas en el scroll.
* *(Opcional/Otras):* `SplitText` (GSAP) para animaciones de letras. No es estrictamente necesario `animate.js` si se usa GSAP.


2. **Animación de Carga (Gótica Moderno):**
* Antes de mostrar el contenido, debe haber un pre-loader de pantalla completa.
* **Concepto:** Un pentagrama gótico estilizado o un monograma del DJ que se "dibuja" con una línea carmesí vibrante en el centro de la pantalla negra. O, una controladora DJ estilizada que se enciende pieza por pieza. El texto "INICIANDO RITUAL..." aparece debajo en una fuente gótica animada.


3. **Animaciones de Scroll (ScrollTrigger):**
* **Secciones:** Al hacer scroll, cada sección debe revelarse con una animación suave (paralaje, fade-in con sutil movimiento hacia arriba).
* **Parallax:** El DJ de la hero section debe tener un ligero efecto de paralaje con el fondo oscuro y texturizado.
* **Cartas de Galería:** Las imágenes de la galería deben "deslizarse" o "escalarse" al entrar en la vista.


4. **Animaciones de Letras:**
* **Títulos principales (Hero Section):** Cada letra del nombre del DJ debe aparecer con un delay, quizás con un efecto de "parpadeo" o "glitch" muy sutil y gótico.
* **Subtítulos:** Un efecto de "escribir" (typing effect) letra por letra.


5. **Animación de la Chaqueta Roja:**
* El color carmesí de la chaqueta roja de imagen_1.png/imagen_2.png debe ser vibrante. Al hacer scroll o pasar el mouse, el color de la chaqueta en las imágenes podría tener un sutil efecto de pulsación o resplandor carmesí.



**Entregables Esperados de Claude Code:**

1. Un archivo `index.html` con la estructura de la página y las secciones.
2. Un archivo `style.css` con el diseño gótico moderno y la tipografía.
3. Un archivo `script.js` que contenga:
* El código para la animación de carga (pre-loader).
* La configuración de ScrollTrigger para todas las secciones.
* Las animaciones específicas de GSAP para la hero section, los títulos y los elementos de la galería.



**Consideraciones Finales para Claude:**
"El resultado final debe ser un sitio que se sienta como si estuvieras entrando a un club nocturno gótico de techno industrial en el año 2040. La atmósfera es clave. Las animaciones deben ser precisas y coreografiadas, no aleatorias. El enfoque en las imágenes proporcionadas es esencial para el branding del DJ."