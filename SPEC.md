# SPEC — La Correspondencia de Santa

> **Versión:** 2.0 — rediseño visual «Órbita Polar» (11 de diciembre de 2026)  
> **Estado:** especificación de implementación sobre el proyecto existente.  
> **Nombre oficial y visible del producto:** **La Correspondencia de Santa**.  
> **Nombre interno de la dirección artística:** **Órbita Polar**. No utilizarlo como nombre de la web, título de pestaña, marca ni metadato público.

## 1. Objetivo y resultado esperado

**La Correspondencia de Santa** es una aplicación web interactiva donde cualquier persona puede escribir y enviar una carta al Polo Norte, recibir una respuesta personalizada de Santa Claus en formato de postal y consultar las cartas enviadas recientemente.

**Objetivo de esta iteración:** transformar la interfaz actual de pergamino navideño clásico en una experiencia **nocturna, celestial, cálida, elegante y responsive**, conservando íntegramente las funcionalidades y la arquitectura existentes. La metáfora visual central es una **carta que se eleva y sigue una órbita sutil hasta el Polo Norte**. Es una expresión conceptual de la ingravidez vinculada al taller de Google Antigravity; **no** una integración técnica con Antigravity, un sistema de seguimiento postal ni un producto espacial.

El resultado debe parecer un producto digital terminado, refinado y confiable, no una interfaz infantil ni una página tecnológica fría. La postal física y su calidez artesanal son el contraste protagonista frente al cielo nocturno.

La arquitectura continúa preparada para desplegarse en **Google Cloud Run** y mantiene puntos de extensión para IA y persistencia real en iteraciones futuras; **ninguna de esas integraciones se implementa ahora**.

### 1.1. Prioridades y reglas de interpretación

1. **Preservar el funcionamiento** documentado en este SPEC y el contrato real de las APIs antes de realizar cambios cosméticos.
2. **Aplicar la nueva dirección artística** de las secciones 3 a 6: estas reemplazan únicamente el aspecto de papel antiguo y la paleta predominante de la versión anterior.
3. **Mantener la identidad postal**: borde perforado, doble marco, estampilla, matasellos, manuscrita, firma, lacre, extracto y fecha son obligatorios.
4. **No inventar capacidades** ni datos. Los mensajes actuales proceden de plantillas, no de un modelo generativo; el historial se guarda en memoria, no de forma permanente.
5. **Preferir intervenciones incrementales** sobre el proyecto existente. Se permite extraer componentes para mantener el código legible, sin modificar arbitrariamente contratos ni rutas.
6. Ante una discrepancia entre una propuesta estética y un requisito funcional, **prevalece el requisito funcional**.

---

## 2. Stack técnico y restricciones

- **Framework:** Next.js 16, App Router y `output: "standalone"`.
- **Lenguaje:** TypeScript en modo estricto.
- **UI y estilos:** React 19 y Tailwind CSS v4 (`@tailwindcss/postcss`).
- **Backend:** Next.js Route Handlers (`src/app/api/carta/route.ts`).
- **Contenedor:** Docker multi-etapa basado en `node:22-alpine`.
- **Despliegue objetivo:** Google Cloud Run con escucha en `0.0.0.0:8080`.
- **Desarrollo local:** Node.js y npm.
- **Diseño:** CSS y SVG ligeros; sin necesidad de WebGL, bibliotecas de animación pesadas, mapas reales ni servicios externos.
- **Fuentes:** priorizar pilas locales del sistema con fallback serif/sans/cursiva; una fuente autoalojada es admisible solo si no introduce fragilidad de build ni carga innecesaria.

**Fuera del alcance:** nueva base de datos, autenticación, nuevas páginas o rutas públicas, integración de Gemini/Vertex AI/otros LLM, envío de correos reales, tracking de cartas, compra de productos, notificaciones, contenidos falsos de demostración en producción y cambios innecesarios en la configuración de Cloud Run.

---

## 3. Dirección de arte: «Órbita Polar»

### 3.1. Narrativa, tono y principios

- **Narrativa:** una noche tranquila sobre el Polo Norte; las cartas viajan por trayectorias suaves, suspendidas en un cielo estrellado, y regresan transformadas en postales cálidas.
- **Emoción:** magia serena, ilusión navideña y cercanía humana; no ciencia ficción, no infantilización ni saturación decorativa.
- **Jerarquía:** primero el nombre y propósito; después escribir la carta; finalmente recibir y consultar la postal.
- **Materialidad:** paneles azul noche y azul profundo, acentos de luz dorada, azul hielo muy discreto y postal de papel marfil.
- **Antigravity conceptual:** órbita punteada, sobre suspendido y elevación breve durante el envío. Sin logotipos de Google ni afirmaciones de integración con la plataforma.
- **Restricción estética:** evitar rojo y verde saturados como superficies principales, muñecos o renos caricaturescos, nieve abundante, efectos 3D y brillos que perjudiquen la lectura.

### 3.2. Paleta y proporción visual de referencia

| Token / papel | HEX | Proporción orientativa | Uso |
|---|---|---:|---|
| `polar-night` | `#101D33` | 55 % | Fondo de página, cielo nocturno. |
| `polar-surface` | `#253752` | 18 % | Paneles, formulario, área de pestañas. |
| `postal-ivory` | `#FFF4E1` | 15 % | Postal, texto principal sobre fondo oscuro. |
| `star-gold` | `#D2B47E` | 8 % | CTA, estrellas pequeñas, detalles de sello y líneas. |
| `ice-blue` | `#A9CEDA` | 4 % | Órbitas, foco complementario y acentos ambientales. |

Las proporciones son una guía de composición, **no** una distribución matemática obligatoria por píxel. Crear tokens adicionales para hover, superficie de input, bordes y errores solo si son necesarios y accesibles.

**Derivados recomendados, no excluyentes:**

- Texto secundario sobre azul: `#C7D3E3`.
- Fondo de input: `#31455F`.
- Texto principal sobre postal: `#203048`.
- Tinta para sello/etiqueta sobre marfil: `#75522C`.
- Acentos navideños **reservados al borde postal y lacre**: vino oscuro `#6B0F1A`, verde pino `#11362A` y dorado postal `#A67C2E` / `#D4AF57`.

**Contraste:** el dorado `#D2B47E` funciona como acento sobre azul oscuro, pero **no** debe utilizarse como texto pequeño directamente sobre marfil; allí usar tinta oscura. Validar relaciones de contraste reales para todas las combinaciones finales.

### 3.3. Tipografía y jerarquía

- **H1:** serif editorial cálida, tipo Fraunces o fallback Georgia/Cambria/serif; 48–60 px escritorio, 32–40 px móvil, con `clamp()` cuando ayude.
- **Encabezados de panel:** serif elegante o sans de carácter, 22–28 px.
- **Texto de interfaz y cuerpo:** sans legible tipo Manrope o pila del sistema, base de **16 px**.
- **Etiquetas de campo:** 14–16 px, persistentes (el placeholder no sustituye la etiqueta).
- **Información secundaria:** normalmente 13–14 px, con contraste suficiente; evitar microtexto funcional.
- **Mensaje de Santa y firma:** manuscrita/cursiva sobria y legible; firma destacada de 22–26 px. Si la cursiva dificulta la lectura en párrafos largos, utilizar serif de lectura para el cuerpo y reservar la manuscrita para la firma.
- No depender de fuentes descargadas durante el build si pueden fallar. Conservar fallback local.

### 3.4. Fondo, iconografía, ilustración y movimiento ambiental

- Sustituir el **fondo global de pergamino antiguo** (rayado horizontal, fibras y viñeteado marrón) por un **cielo azul noche** con, como máximo, un degradado suave y puntos estelares contenidos.
- Dibujar estrellas y una **trayectoria curva/orbital** decorativa mediante CSS o SVG liviano; sin imágenes externas obligatorias.
- Sobre pequeño de silueta simple: papel marfil con trazo dorado; evitar clipart o emojis grandes como ilustración principal.
- Estrellas y órbitas detrás del contenido, con baja opacidad y `pointer-events: none`; sin interceptar clics ni producir overflow horizontal.
- **Conservar `NieveFondo`** y su intención original: 8 copos en móvil y 16 en escritorio, con CSS `transform: translate3d(...)`, `pointer-events-none`, `aria-hidden="true"` y soporte de `prefers-reduced-motion: reduce`. Ajustar la opacidad para que no compita visualmente con las estrellas ni perjudique el rendimiento.
- Animar solo transformaciones y opacidad en lo posible. No utilizar WebGL, canvas de partículas, filtros de desenfoque animados ni bucles JavaScript para efectos decorativos.
- Con movimiento reducido, la órbita/sobre/estrellas/nieve deben ser estáticos o quedar sin animación; nunca se debe ocultar contenido informativo.

---

## 4. Estructura y contenido de la experiencia

### 4.1. Página principal y hero

El producto es una **única experiencia principal** con formulario a la izquierda y buzón a la derecha en escritorio, adaptada a una columna en pantallas estrechas.

**Textos públicos recomendados:**

- Etiqueta superior: `✦ SERVICIO POSTAL DEL POLO NORTE ✦` (los símbolos pueden dibujarse decorativamente).
- **H1 exacto y permanente:** `La Correspondencia de Santa`.
- Frase editorial: `Hay deseos que alcanzan las estrellas.`
- Subtítulo explicativo: `Escribe tu carta, envíala al Polo Norte y recibe una postal especial de Santa Claus.`

Hero centrado, de altura moderada: el formulario debe quedar visible sin exigir un desplazamiento excesivo. Evitar titular reemplazado por «Órbita Polar» o «Polar Observatory».

### 4.2. Layout de escritorio, tablet y móvil

- **Escritorio (referencia ≥ 1024 px):** contenedor centrado, ancho máximo aproximado 1120–1240 px; formulario **42 %** y buzón/portal de postal **58 %**, con separación de 24–32 px. Las proporciones pueden ajustarse según el contenido real.
- **Tablet:** mantener dos columnas solo si cada panel conserva ancho cómodo; de lo contrario apilar, sin reducir textos funcionales.
- **Móvil:** hero compacto, luego formulario a ancho completo, después pestañas y postal/lista de recientes, y footer. Campos, CTA y tarjetas sin desplazamiento horizontal.
- No establecer alturas fijas que corten las respuestas largas; permitir que la postal crezca verticalmente.
- Márgenes y espaciado mediante escala consistente; radios contenidos (aprox. 12–20 px para paneles y menores para controles). Sombras suaves que sugieran levitación, no interfaces de cristal.

### 4.3. Formulario: «Escribe tu carta»

Panel oscuro `polar-surface` con título, breve descripción y los **tres campos obligatorios** existentes:

1. **Tu nombre**.
2. **Tu ciudad**.
3. **Tu carta para Santa** — máximo **500 caracteres**, contador visible y en vivo `0 / 500`.

Reglas:

- Mantener los placeholders del proyecto o ajustarlos solo por claridad, sin reemplazar etiquetas.
- Conservar **chips de sugerencias rápidas** que rellenan el mensaje con ideas festivas. Estética: cápsulas azul oscuro, bordes tenues, contraste y estados de teclado.
- Validar en **cliente y servidor**: campos no vacíos (también después de eliminar espacios cuando corresponda) y carta que no supere los 500 caracteres. Respetar el comportamiento y los contratos implementados para otras validaciones existentes; no introducir límites contradictorios.
- CTA dorado `star-gold` con texto azul oscuro, etiqueta **`Enviar carta al Polo Norte`** y estado de carga **`Los elfos están entregando tu carta...`**.
- Durante el envío, impedir solicitudes duplicadas, señalar estado ocupado y conservar la información del usuario ante error.
- Errores junto al campo correspondiente, no comunicados solo por color.
- Inputs con un estado de foco bien visible, de tamaño cómodo y autofill legible.

### 4.4. Buzón: pestañas

Panel derecho azul profundo, con pestañas:

- **`Postal de Santa`** (principal).
- **`Cartas recientes`** (segunda) con **contador dinámico**.

La pestaña activa debe diferenciarse con superficie marfil o un indicador accesible; la inactiva debe mantener contraste suficiente. Usar semántica accesible para pestañas o controles equivalentes y coherentes con el patrón elegido. El cambio de pestaña nunca debe perder la selección ni el estado de respuesta de forma accidental.

### 4.5. Postal real de Santa — protagonista

Superficie principal **marfil** `postal-ivory`, con texto en tinta oscura, buena separación interior y una apariencia de correspondencia física autenticada. **Elementos obligatorios:**

- **Borde perforado postal** (`.borde-postal` o equivalente), con toques finos de **rojo oscuro, dorado y verde pino**.
- **Doble marco interior** (`.borde-sello-postal-inner` o equivalente).
- **Matasellos circular** con el texto **`CORREO · 25 DIC · POLAR`**.
- **Estampilla** **`Polo Norte Exprés`**.
- **Mensaje de Santa**, legible y con tratamiento manuscrito/cursivo apropiado (`.font-manuscrita` o equivalente).
- **Firma** **`Santa Claus, Polo Norte`** y leyenda **`Sello de Lacre · Navidad`**.
- **Extracto de la carta enviada** y **fecha** en el pie.

Estos elementos deben estar presentes **también en móvil**, aunque se reorganicen para evitar que sello y matasellos tapen el mensaje. No reemplazar la postal por una tarjeta informativa plana. No insertar datos inventados: utilizar los datos que realmente devuelve la API y los ya disponibles en el estado de la aplicación.

**Estado vacío:** ilustración pequeña de sobre en órbita (SVG/CSS), título **`Tu postal aparecerá aquí`** y una indicación comprensible de completar y enviar la carta. No simular una respuesta recibida.

**Estado de carga:** presentar **`Los elfos están entregando tu carta...`**, acompañado opcionalmente de un movimiento breve del sobre sobre una órbita. No retrasar artificialmente la respuesta real del servidor para completar la animación.

**Estado exitoso:** mostrar la postal verdadera en esta pestaña. En móvil puede llevarse la atención hacia la postal mediante desplazamiento/foco predecible, respetando movimiento reducido y sin saltos si ocurre un error.

### 4.6. Cartas recientes

- Consumir **`GET /api/carta`** para mostrar las cartas almacenadas, de la **más reciente a la más antigua**.
- Conservar el **contador dinámico**, botón **`Actualizar`** y botón **`Ver postal`** por registro, que reabre la postal en la pestaña principal.
- Diseñar las entradas como pequeñas **fichas de correspondencia**, legibles sobre fondo oscuro y con datos reales disponibles según los tipos existentes.
- Diseñar estados vacío, carga (cuando corresponda), error y lista con contenido.
- No agregar a la interfaz nuevos datos personales ni supuestos datos de envío que no proporcione el modelo actual.
- Recordar que el almacenamiento en memoria limita la durabilidad del historial; no anunciar que las cartas quedan guardadas para siempre.

### 4.7. Footer

Footer discreto sobre el fondo nocturno, con el nombre **`La Correspondencia de Santa`** y, cuando corresponda, una referencia informativa al taller y a Google Cloud Run. No afirmar que la respuesta la produce una IA ni que los envíos son correos postales reales.

---

## 5. Estados de interacción y animaciones

| Estado | Presentación y comportamiento requerido |
|---|---|
| Inicial | Hero visible, formulario utilizable, pestaña postal seleccionada, estado vacío comprensible. |
| Escritura | Contador en vivo, chips interactivos, inputs legibles y foco perceptible. |
| Validación inválida | Error junto al campo, sin solicitud inválida enviada desde el cliente; servidor valida nuevamente. |
| Envío | Botón ocupado, mensaje exacto de carga, prevención de doble envío, microanimación orbital opcional. |
| Éxito | Postal real con detalles obligatorios, pestaña postal activa, historial actualizado según arquitectura real. |
| Error de envío | Mensaje comprensible; no presentar éxito falso, no eliminar inesperadamente el texto ingresado. |
| Historial vacío | Estado vacío significativo, botón Actualizar disponible según el comportamiento vigente. |
| Historial con datos | Contador, orden descendente, Actualizar y Ver postal funcionales. |
| Error al cargar historial | Mensaje claro y opción existente de reintentar/Actualizar; nunca contenido inventado. |

**Movimiento:**

- Aparición de postal: opacidad + pequeño desplazamiento de unos 4–10 px, duración orientativa 200–350 ms.
- Carta sobre trayectoria: animación **sutil** durante el estado real de envío, sin espectáculo prolongado, sin bloquear la interfaz ni desplazar el layout.
- Estrellas: preferiblemente estáticas o con variaciones muy suaves; la nieve permanece ligera según la sección 3.4.
- Respetar `prefers-reduced-motion: reduce` para todas las animaciones decorativas y cualquier desplazamiento automático; no eliminar feedback funcional.

---

## 6. Accesibilidad, responsive y rendimiento

### 6.1. Accesibilidad (objetivo WCAG 2.2 AA donde aplique)

- Texto general sobre superficies con **contraste ≥ 4.5:1**; texto grande y elementos de interfaz relevantes **≥ 3:1** según criterio aplicable.
- Títulos y controles visibles sobre fondos sólidos; no colocar contenido importante directamente sobre estrellas o halos.
- Etiquetas vinculadas a controles, estados de error textuales y foco visible.
- Navegación completa por teclado; pestañas con estados y comportamiento accesibles al patrón utilizado.
- Áreas de toque cómodas, idealmente **44 × 44 px** cuando el diseño lo permita, y separación apropiada.
- Texto funcional por lo general de **16 px**; evitar textos esenciales diminutos.
- Idioma de página en español.
- Mensajes de carga y resultado anunciados adecuadamente a tecnologías de asistencia sin provocar anuncios repetitivos.
- Elementos decorativos excluidos del árbol de accesibilidad; nunca usar la órbita como único indicador de progreso.
- Soportar ampliación al 200 % y redimensionamiento sin pérdida de información o funcionalidad.

### 6.2. Pruebas de vista

Inspeccionar, al menos, anchos de **320, 375, 390, 430, 768, 1024 y 1440 px**, con contenido real, nombres/ciudades largas y cartas cercanas a 500 caracteres. No generar desplazamiento horizontal ni truncar el texto de la postal.

### 6.3. Rendimiento

- CSS/SVG en vez de dependencias 3D o librerías gráficas pesadas.
- Priorizar `transform` y `opacity`, no animar filtros costosos ni grandes propiedades de layout.
- Evitar re-renderizados y nodos decorativos innecesarios.
- No depender de recursos externos imprescindibles para la identidad de la página.
- Mantener el diseño funcional aun cuando las animaciones estén desactivadas.

---

## 7. Funcionalidad y contratos que deben conservarse

### 7.1. Envío y respuesta

- **`POST /api/carta`**: continuar utilizando el contrato de entrada/salida real definido en `src/app/api/carta/route.ts` y los tipos compartidos existentes. No redefinir ese contrato desde la UI sin leerlo.
- `src/lib/santa.ts`: conservar **`generarRespuesta({ nombre, ciudad, carta })`** con la selección variada de **5 plantillas cálidas en español**, que incorporan remitente, ciudad y referencias navideñas; la firma se presenta destacada en la interfaz postal para evitar duplicados.
- Validación de campos y límite de **500 caracteres** en cliente y servidor.
- Gestión de loading, éxito, errores de red/servidor y prevención de doble envío.

### 7.2. Almacenamiento e historial

- `src/lib/store.ts`: mantener una lista en memoria en `globalThis` con un tope de **50 cartas recientes**.
- **`GET /api/carta`**: recuperar cartas recientes en el orden indicado.
- **Limitación conocida:** los datos pueden perderse al reiniciar el proceso y pueden diferir entre instancias de Cloud Run. No incorporar persistencia nueva ni ocultar esta limitación.

---

## 8. Estructura de archivos de referencia

La siguiente es la **estructura actual de referencia**, no una orden de recrear archivos existentes. Se permite extraer componentes presentacionales a `src/components/` cuando mejore la claridad y no duplique la lógica de negocio.

```text
correspondencia-santa/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── carta/
│   │   │       └── route.ts      # Endpoints GET y POST de cartas
│   │   ├── globals.css           # Tailwind v4, tokens Órbita Polar, postal y nieve
│   │   ├── layout.tsx            # Layout raíz en español, nombre y metadatos
│   │   └── page.tsx              # Página principal: hero y dos paneles responsive
│   ├── components/
│   │   └── NieveFondo.tsx        # Nieve ligera, reducción de movimiento
│   ├── lib/
│   │   ├── santa.ts              # generarRespuesta() con 5 plantillas
│   │   └── store.ts              # Almacenamiento en memoria (globalThis)
│   └── types/
│       └── carta.ts              # Interfaces TypeScript compartidas
├── next.config.ts                # output: "standalone"
├── postcss.config.mjs            # Plugin PostCSS para Tailwind v4
├── tsconfig.json                 # TypeScript
├── package.json                 # Dependencias y scripts
├── Dockerfile                   # Imagen multi-etapa (0.0.0.0:8080)
├── .dockerignore                # Exclusiones de Docker
├── .gcloudignore                # Exclusiones de despliegue
├── .gitignore                   # Ignorar archivos .env* y artefactos
└── SPEC.md                      # Fuente de verdad del alcance y diseño objetivo
```

---

## 9. Instrucciones de implementación para Google Antigravity IDE

**Trabajar directamente en el repositorio abierto**, utilizando este `SPEC.md` como fuente principal de requisitos. **No** generar una segunda aplicación, no dejar el proyecto solo en forma de maqueta y no reescribir `SPEC.md` para justificar omisiones.

### 9.1. Orden de trabajo

1. **Auditar:** leer `SPEC.md`, `package.json`, página, estilos, componentes, tipos, APIs, generación de respuestas, almacenamiento y archivos de despliegue. Identificar el estado real y riesgos. Si una ruta indicada no existe, localizar la implementación actual en vez de inventarla.
2. **Sistema visual:** implementar tokens, tipografía, superficies y atmósfera celestial en CSS/SVG. Conservar nieve y detalles postales.
3. **Componentes:** rediseñar hero, formulario, chips, botón, pestañas, postal, estado vacío, historial y footer; extraer componentes solo cuando aporte mantenibilidad.
4. **Integración funcional:** asegurar los flujos reales con `POST /api/carta` y `GET /api/carta`, las validaciones, los cinco mensajes plantilla y los estados.
5. **Responsive y accesibilidad:** optimizar vista móvil, foco, contraste, teclado, semántica, texto largo y movimiento reducido.
6. **QA final:** ejecutar comprobaciones y corregir los defectos del alcance, verificando que continúa funcionando en local y que el build de producción permanece compatible con Cloud Run.

**Ejecución:** avanzar por estas etapas dentro de la misma tarea, validando cada una antes de continuar. No detenerse tras entregar un plan: **implementar** las modificaciones. Pedir intervención humana solo si aparece una decisión bloqueante, una acción destructiva o una operación externa con consecuencias (por ejemplo, despliegue real o uso de credenciales). No hacer despliegues ni cambios de recursos cloud sin autorización.

### 9.2. Criterios de aceptación funcionales

- [ ] El nombre público y SEO es **La Correspondencia de Santa**; «Órbita Polar» aparece solo como dirección artística interna cuando sea necesario.
- [ ] Existen los tres campos obligatorios, contador en vivo **0 / 500**, chips y validación cliente/servidor.
- [ ] El CTA y el texto de carga coinciden con este SPEC; los errores son comprensibles y no se realizan dobles envíos.
- [ ] `POST /api/carta` sigue funcionando con las cinco plantillas prediseñadas.
- [ ] La postal conserva borde perforado, doble marco, matasellos, estampilla, manuscrita, firma, lacre, extracto y fecha.
- [ ] Existen y funcionan las dos pestañas, contador, `Actualizar`, `Ver postal`, orden descendente y estados vacíos.
- [ ] El historial sigue usando memoria con límite de 50 elementos; no se agregaron IA, persistencia ni rutas innecesarias.

### 9.3. Criterios de aceptación visuales y de accesibilidad

- [ ] Fondo azul noche, paneles profundos, postal marfil y acentos dorados/hielo siguiendo la paleta.
- [ ] Hero con el nombre correcto, frase editorial y propósito claro.
- [ ] Atmósfera estelar/orbital sutil que no obstruye los controles ni desplaza la página.
- [ ] Postal protagonista, legible y sin superposiciones incluso en móvil.
- [ ] Composición responsive sin overflow en anchos de 320 a 1440 px.
- [ ] Contraste, foco, navegación de teclado, estados anunciados y reducción de movimiento comprobados.
- [ ] Efectos livianos; sin grandes librerías gráficas ni recursos externos obligatorios.

### 9.4. Validación y reporte final del agente

- Ejecutar, según los scripts realmente disponibles: **lint, comprobación de tipos y build de producción**; incluir pruebas existentes si las hay. No asumir nombres de scripts sin revisar `package.json`.
- Si Antigravity dispone de navegador: revisar estados inicial, vacío, error, éxito, postal real e historial en escritorio y móvil. Corregir desbordamientos, superposiciones y problemas de contraste.
- Verificar que no se introdujeron errores de compilación, hidratación, imports o consola.
- Informar al finalizar: **archivos modificados, funcionalidades verificadas, validaciones ejecutadas y resultados reales, pendientes y limitaciones**. No declarar como realizadas pruebas no ejecutadas.
- No publicar ni desplegar a Cloud Run sin aprobación explícita.

---

## 10. Ejecutar en local

1. **Instalar dependencias:**
   ```powershell
   npm install
   ```
2. **Iniciar el servidor:**
   ```powershell
   npm run dev
   ```
   En Windows, si Turbopack da `EACCES` en `127.0.0.1`, utilizar `npx next dev --webpack`.
3. **Abrir:** `http://localhost:3000`.
4. **Build de producción y modo standalone:**
   ```powershell
   npm run build
   node .next/standalone/server.js
   ```
   En Windows, si Turbopack presenta `EACCES` en build, probar `npx next build --webpack`.

---

## 11. Despliegue en Google Cloud Run (referencia; NO ejecutarlo automáticamente)

> Prerrequisito: Google Cloud CLI autenticado (`gcloud auth login`) y proyecto seleccionado (`gcloud config set project TU_PROYECTO_ID`). Desplegar **solo con autorización expresa**.

```powershell
gcloud run deploy correspondencia-santa `
  --source . `
  --region us-central1 `
  --allow-unauthenticated
```

El contenedor actual:

- Se construye en tres etapas (`deps`, `builder`, `runner`) sobre `node:22-alpine`.
- Ejecuta `standalone` de Next.js como usuario no-root `nextjs`.
- Escucha en `HOSTNAME="0.0.0.0"` y `PORT="8080"`.
- Excluye `node_modules`, `.next`, `.git` y `.env*` mediante `.dockerignore` y `.gcloudignore`.

---

## 12. Decisiones preservadas y ajustes de esta versión

### 12.1. Decisiones previas que se conservan

- **Sin IA por ahora:** `generarRespuesta()` usa cinco plantillas. La interfaz no duplica la firma de Santa.
- **Memoria temporal:** hasta 50 cartas con `globalThis`; se reconoce la volatilidad y la no sincronización entre instancias.
- **Fuentes con fallback local:** build fiable sin depender de descargas externas.
- **Efectos CSS ligeros:** nieve y postal sin imágenes externas obligatorias ni bucles JS de animación.
- **Validación duplicada:** primero cliente para UX, luego servidor para integridad.
- **Next.js standalone y Docker:** se mantiene la compatibilidad con Cloud Run.

### 12.2. Cambios de diseño establecidos por esta versión

- Se **reemplaza la paleta predominante** vino/verde/pergamino por noche polar/azul profundo/marfil/oro/hielo.
- Se **elimina el pergamino antiguo del fondo global** y se mantiene el concepto de papel en la **postal**, donde tiene sentido narrativo.
- Se incorpora una ambientación **estelar y orbital sutil**, en convivencia controlada con `NieveFondo`.
- Se rediseñan hero, contenedores, formulario, pestañas, lista y footer, **sin alterar la funcionalidad**.
- Los detalles rojo/verde/dorado **permanecen en la postal** por requisito expreso.
- El nombre **La Correspondencia de Santa** es invariable; «Órbita Polar» **no es un renombrado**.

---

## 13. Futuras iteraciones — expresamente fuera del rediseño actual

- [ ] **Integrar un modelo de IA** para responder: sustituir plantillas con una llamada segura a un modelo como Gemini (Google AI Studio o Vertex AI) mediante variables de entorno y manejo asíncrono.
- [ ] **Persistencia real:** sustituir `src/lib/store.ts` por una base de datos (por ejemplo Firestore, Cloud SQL o Supabase) y considerar privacidad/retención antes de ampliar el acceso público.
- [ ] **Pruebas automatizadas ampliadas:** pruebas unitarias para `generarRespuesta()` y de integración para `/api/carta`.

Estos puntos describen oportunidades futuras, **no son tareas para ejecutar al aplicar este SPEC**.
