# La Correspondencia de Santa (`correspondencia-santa`)

Aplicación web interactiva donde cualquier persona puede escribir y enviar una carta al Polo Norte, recibir una postal personalizada de Santa Claus generada con Gemini y consultar las cartas enviadas recientemente.

**URL en producción (Google Cloud Run):**  
https://correspondencia-santa-5ltunjg6ga-uc.a.run.app

---

## ¿Qué hace?

- **Envío de cartas:** formulario para ingresar nombre, ciudad y carta (hasta 500 caracteres), con sugerencias rápidas y validación.
- **Respuesta personalizada con IA:** genera la postal de Santa Claus en español mediante Vertex AI (`gemini-3.8-flash`).
- **Persistencia en Firestore:** guarda cada carta junto con su respuesta y timestamp del servidor en la colección `cartas`. Si ocurre un error al guardar en Firestore, la respuesta de Santa se muestra igualmente al usuario y el error queda registrado en los logs del servidor.
- **Cartas recientes:** pestaña conectada a `GET /api/cartas` que muestra las 20 cartas más recientes ordenadas por fecha descendente y permite abrir cada postal.

---

## Arquitectura del proyecto

- **Frontend:** Next.js 16 (App Router, `output: "standalone"`), React 19, TypeScript y Tailwind CSS v4.
  - `src/app/page.tsx`: vista principal con el formulario y las pestañas del buzón (*Tu postal* y *Cartas recientes*).
  - `src/components/PostalSanta.tsx`: visualización de la postal de respuesta de Santa.
  - `src/components/CartasRecientes.tsx`: listado de las últimas 20 cartas obtenidas desde `/api/cartas`.
  - `src/components/AtmosferaPolar.tsx`, `src/components/NieveFondo.tsx`, `src/components/SobreOrbital.tsx`: elementos visuales de la experiencia.
- **Backend (Next.js Route Handlers):**
  - `POST /api/carta` (`src/app/api/carta/route.ts`): valida los datos, consulta a Gemini vía `@google/genai` (Vertex AI) y almacena el documento en Firestore (`nombre`, `ciudad`, `carta`, `respuesta`, `createdAt`).
  - `GET /api/cartas` (`src/app/api/cartas/route.ts`): endpoint dinámico (`force-dynamic`) que consulta en Firestore las 20 cartas más recientes ordenadas por `createdAt` descendente, devolviendo `id`, `nombre`, `ciudad`, `respuesta` y `createdAt`.
  - `src/lib/firestore.ts`: cliente singleton de `@google-cloud/firestore` usando Application Default Credentials (ADC).
- **Infraestructura y despliegue:**
  - `Dockerfile` preparado para ejecutarse en **Google Cloud Run** (región `us-central1`, proyecto `gdp-event-ujii64`), usando ADC sin API keys ni archivos JSON de credenciales.

---

## Pasos para ejecutar el proyecto localmente

### Requisitos previos
- Node.js (v22 recomendado) y `npm`
- Google Cloud CLI (`gcloud`) con acceso al proyecto `gdp-event-ujii64`

### 1. Instalar dependencias
```bash
npm install
```

### 2. Autenticarse con Application Default Credentials (ADC)
Necesario para que el servidor local pueda conectarse a Vertex AI y Firestore sin claves estáticas:
```bash
gcloud auth application-default login
```

### 3. Iniciar el servidor de desarrollo
```bash
npm run dev
```

Abre `http://localhost:3000` en tu navegador.

### 4. Compilar y ejecutar en modo producción (opcional)
```bash
npm run build
npm start
```
