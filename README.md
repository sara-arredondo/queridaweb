# Querida Web

**Un espacio digital para explorar, compartir y conectar historias a través del diseño, la cultura y la experimentación visual.**

Querida Web es un sitio desarrollado con React que reúne proyectos y producciones en una experiencia visual e interactiva. El proyecto combina diseño de interfaces, desarrollo frontend y animaciones para construir una navegación editorial, dinámica y adaptable a distintos dispositivos.

El sitio también cuenta con un CMS privado que permite gestionar el contenido de los proyectos mediante Firebase.

## ✦ Características

- **Experiencia interactiva:** navegación y transiciones animadas para dar ritmo a la exploración del contenido.
- **Manifiesto visual:** composición de lectura horizontal con animaciones y elementos gráficos interactivos.
- **Archivo de proyectos:** listado de producciones con filtros y vistas diferenciadas para escritorio y dispositivos móviles.
- **Detalle de proyectos:** páginas individuales con información, imágenes, galerías, equipo y reconocimientos.
- **CMS privado:** espacio de administración protegido para gestionar el contenido.
- **Diseño responsive:** componentes y comportamientos adaptados a diferentes tamaños de pantalla.

## 🛠️ Tecnologías

| Tecnología | Uso |
| --- | --- |
| React 19 | Construcción de interfaces y componentes |
| Vite 7 | Entorno de desarrollo y herramienta de construcción |
| Material UI | Componentes y sistema de estilos |
| React Router | Enrutamiento de la aplicación |
| GSAP | Animaciones e interacciones |
| Three.js | Recursos gráficos y experimentación 3D |
| Firebase | Autenticación, base de datos y almacenamiento |
| ESLint | Análisis estático y consistencia del código |

## 📁 Estructura del proyecto

```
queridaweb/
├── public/
│   └── fonts/
├── src/
│   ├── assets/
│   │   └── projects/
│   ├── components/
│   │   └── projects/
│   ├── config/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── router/
│   ├── seed/
│   ├── services/
│   ├── styles/
│   └── views/
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

### Organización

- `assets/`: recursos gráficos, tipografías e imágenes de los proyectos.
- `components/`: componentes reutilizables de interfaz y presentación.
- `components/projects/`: componentes para las páginas de detalle.
- `config/`: configuración de navegación.
- `context/`: estado compartido de los proyectos.
- `data/`: datos y configuración de proyectos.
- `hooks/`: hooks personalizados para interacciones y lógica de interfaz.
- `lib/`: inicialización de servicios externos, como Firebase.
- `router/`: rutas públicas y privadas.
- `services/`: comunicación con Firestore y servicios de imágenes.
- `views/`: vistas principales de la aplicación.

## 🚀 Instalación y ejecución

### Requisitos

- Node.js
- npm
- Un proyecto de Firebase configurado

### 1. Clonar el repositorio

```bash
git clone https://github.com/sara-arredondo/queridaweb.git
cd queridaweb
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto y agrega las credenciales de tu proyecto Firebase:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
```

Reemplaza los valores de ejemplo con las credenciales correspondientes de Firebase. No subas el archivo `.env` al repositorio.

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

Vite mostrará en la terminal la dirección local para abrir la aplicación en el navegador.

## 📦 Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la versión de producción |
| `npm run preview` | Previsualiza la compilación de producción |
| `npm run lint` | Ejecuta ESLint |

## 🔐 CMS y Firebase

La aplicación utiliza Firebase para los servicios de autenticación, Cloud Firestore y almacenamiento de archivos.

El acceso al CMS se encuentra separado de la navegación pública y protegido mediante una ruta privada. Para utilizar las funciones de administración es necesario configurar las credenciales de Firebase y los permisos correspondientes en el proyecto.

## 🌐 Despliegue

El proyecto está preparado para desplegarse en Vercel. La configuración de compilación utiliza los scripts de Vite.

Al configurar el proyecto en Vercel:

1. Conecta el repositorio de GitHub.
2. Configura las variables de entorno de Firebase en el panel del proyecto.
3. Utiliza `npm run build` como comando de compilación.
4. Utiliza `dist` como directorio de salida.

## ✍️ Autora

**Sara Arredondo Giraldo**  
Diseñadora UX/UI · Diseñadora gráfica · Frontend Developer

[GitHub](https://github.com/sara-arredondo)

---

_Querida Web — diseño, código e historias en movimiento._
