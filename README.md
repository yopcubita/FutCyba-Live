# ⚽ GolCuba Live - Plataforma de Fútbol Cubano e Internacional & Apuestas Deportivas

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5.3-blue.svg)](https://www.typescriptlang.org/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8.svg)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Firestore%20%26%20Auth-ffca28.svg)](https://firebase.google.com/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646cff.svg)](https://vitejs.dev/)

**GolCuba Live** es una aplicación web progresiva y plataforma interactiva de fútbol diseñada especialmente para la afición cubana y los amantes del balompié internacional. Combina marcadores en tiempo real, seguimiento especializado del Campeonato Nacional de Cuba y legionarios, narración por audio, modo ahorro de datos para redes móviles, comunidad interactiva y una casa de apuestas deportivas con soporte para pagos en **CUP (Transfermóvil / EnZona)** y **USDT**.

---

## 🌟 Características Principales

### 1. 📡 Marcadores en Vivo & Cobertura Multiliga
- **Campeonato Nacional de Cuba**: Cobertura de las 16 provincias (Villa Clara, La Habana, Santiago de Cuba, Pinar del Río, Cienfuegos, Ciego de Ávila, etc.).
- **Grandes Ligas Internacionales**: LaLiga EA Sports 🇪🇸, Premier League 🏴󠁧󠁢󠁥󠁮󠁧󠁿, Serie A 🇮🇹, Ligue 1 🇫🇷, Bundesliga 🇩🇪, MLS 🇺🇸 y UEFA Champions League 🏆.
- **Selección Nacional de Cuba**: Seguimiento a los Leones del Caribe en Eliminatorias y Concacaf Nations League.
- **Escudos Oficiales & Vectoriales**: Emblemas en alta resolución de clubes mundiales y escudos heráldicos de los equipos provinciales cubanos.

### 2. 📻 Narrador Radial por Audio (Síntesis de Voz)
- Narración automatizada de goles, tarjetas, alineaciones y resúmenes de partidos.
- Reproducción de sonido de estadio y cánticos para una experiencia inmersiva.
- Adaptado para escuchar los partidos sin necesidad de mirar la pantalla o consumir video en tiempo real.

### 3. 📉 Modo Ahorro de Datos (Especial para Cuba)
- Modo de bajo consumo diseñado para paquetes de datos móviles (ETECSA).
- Desactiva imágenes pesadas, reduce el refresco de red y prioriza texto y marcadores esenciales.

### 4. 🇨🇺 Hub del Fútbol Cubano & Legionarios
- **Directorio de Clubes**: Fichas de las 16 selecciones provinciales con estadios, apodos y títulos.
- **Rastreador de Legionarios**: Estadísticas y actualidad de futbolistas cubanos en ligas de Europa, MLS, Costa Rica, Guatemala, etc.
- **Palmarés Histórico**: Registro de campeonatos nacionales desde 1912.

### 5. 🎲 Casa de Apuestas Deportivas & Billetera
- **Mercados de Apuestas**: Ganador del partido (1X2), Ambos Anotan, Doble Oportunidad, Más/Menos de 2.5 goles.
- **Boleta de Apuestas Dinámica**: Apuestas Simples y Combinadas (Parlay) con cálculo de ganancias potenciales en tiempo real.
- **Billetera Multi-Moneda**:
  - **CUP**: Recargas y retiros mediante transferencias con tarjeta magnética (Transfermóvil / EnZona).
  - **USDT (TRC-20)**: Transacciones con criptomonedas y dirección de billetera dedicada.
  - Comprobantes de pago y verificación administrativa.

### 6. 💬 Comunidad & Interacción
- Sala de comentarios en tiempo real para cada partido.
- Sistema de votación y predicciones de los aficionados con barras de porcentaje.

### 7. 🛠️ Panel de Administración Completo
- **Gestión de Partidos**: Crear, editar resultados en vivo, minutos, estados (En Vivo, Finalizado, Próximo) y cuotas de apuestas.
- **Gestión Financiera**: Aprobación y rechazo de solicitudes de recarga y retiro en CUP y USDT.
- **Liquidación Automática de Apuestas**: Marcar ganadores y acreditar saldo a las cuentas de los usuarios.
- **Ajustes del Sistema**: Modificación de números de tarjeta Transfermóvil/EnZona y tasas de cambio.

---

## 🚀 Tecnologías Utilizadas

- **Frontend**: [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Estilos**: [Tailwind CSS](https://tailwindcss.com/)
- **Iconografía**: [Lucide React](https://lucide.dev/)
- **Base de Datos & Auth**: [Firebase Firestore](https://firebase.google.com/docs/firestore) y [Firebase Authentication](https://firebase.google.com/docs/auth)
- **Audio**: Web Speech Synthesis API & Web Audio API
- **Build Tool**: [Vite](https://vitejs.dev/)

---

## 📦 Estructura del Proyecto

```text
├── src/
│   ├── components/            # Componentes React
│   │   ├── AdminConsole.tsx   # Panel de control de administradores
│   │   ├── BettingHub.tsx     # Casa de apuestas y gestión de boletas
│   │   ├── CubanFootballHub.tsx # Directorio y legionarios cubanos
│   │   ├── Header.tsx         # Barra superior, billetera y navegación
│   │   ├── MatchCard.tsx      # Tarjeta individual de partido en vivo
│   │   ├── MatchDetailModal.tsx # Detalle, alineaciones, chat y cuotas
│   │   ├── NationalTeamHub.tsx # Hub de la Selección de Cuba
│   │   ├── StandingsTable.tsx # Tablas de posiciones clasificatorias
│   │   ├── TeamBadge.tsx      # Componente inteligente de escudos
│   │   └── WalletModal.tsx    # Modal de recargas y retiros (CUP/USDT)
│   ├── data/
│   │   ├── mockFootballData.ts # Datos de partidos, ligas y cuotas
│   │   └── teamBadges.ts      # Registro y resolución de escudos oficiales
│   ├── services/
│   │   ├── audioNarration.ts  # Motor de audio y síntesis de voz
│   │   └── firestoreService.ts # Consultas y mutaciones a Firebase Firestore
│   ├── firebase.ts            # Inicialización y configuración de Firebase
│   ├── types.ts               # Definiciones de TypeScript
│   ├── App.tsx                # Componente principal y enrutador de vistas
│   └── main.tsx               # Entrada de la aplicación
├── firestore.rules            # Reglas de seguridad de Firestore
├── package.json
└── vite.config.ts
```

---

## 💻 Instalación y Ejecución Local

### Prerrequisitos
- [Node.js](https://nodejs.org/) (versión 18 o superior)
- npm o yarn

### Pasos

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/tu-usuario/golcuba-live.git
   cd golcuba-live
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Configurar Firebase:**
   Crea un archivo `.env` o verifica `firebase-applet-config.json` con tus credenciales de Firebase:
   ```env
   VITE_FIREBASE_API_KEY=tu_api_key
   VITE_FIREBASE_AUTH_DOMAIN=tu_proyecto.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=tu_proyecto_id
   VITE_FIREBASE_STORAGE_BUCKET=tu_proyecto.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=tu_sender_id
   VITE_FIREBASE_APP_ID=tu_app_id
   ```

4. **Iniciar en modo desarrollo:**
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

5. **Construir para producción:**
   ```bash
   npm run build
   ```

---

## 🔒 Reglas de Seguridad & Roles

La aplicación implementa seguridad granular en Firestore:
- Los usuarios solo pueden editar su propio perfil y consultar sus apuestas y transacciones.
- Solo los administradores autorizados pueden aprobar recargas, actualizar marcadores y liquidar tickets de apuestas.

---

## 📄 Licencia

Este proyecto está distribuido bajo la licencia **MIT**. Consulta el archivo `LICENSE` para más detalles.
