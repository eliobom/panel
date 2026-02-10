# App Móvil - Gestión de Equipos Industriales

Aplicación móvil React Native/Expo para la gestión de equipos industriales, diseñada para clientes, técnicos y usuarios generales.

## 📱 Características Principales

### 🔐 Autenticación y Perfiles
- Login con email y contraseña
- Detección automática de tipo de usuario:
  - Cliente Administrador
  - Cliente Técnico  
  - Usuario General

### 👔 Cliente Administrador
- 📊 **Dashboard con gráficas** - Estadísticas generales (solo lectura)
- 🧰 **Activos adquiridos** - Ver equipos asignados, editar ubicación y responsable
- 🔧 **Mantenimientos adquiridos** - Ver mantenimientos y crear tickets asociados
- 🏗️ **Montajes adquiridos** - Ver montajes y crear tickets
- 🧾 **Órdenes de compra** - Ver órdenes y descargar PDFs

### 🛠️ Cliente Técnico
- Ver activos alquilados
- Crear tickets sobre esos activos
- Ver estado de sus solicitudes

### 🌐 Usuario General (No cliente)
- Login
- Información de la empresa
- Casos de éxito
- Nuestros clientes
- Equipos disponibles (info limitada)
- Botón de contacto por WhatsApp

### 🤖 Automatizaciones
- Notificaciones push para:
  - Alertas de vencimientos
  - Tickets creados o resueltos
  - Correos automáticos al cliente

### 🚀 Futuras Implementaciones
- 📍 **Geolocalización de equipos**
  - Ubicación en tiempo real
  - Visualización en mapa
  - Historial de movimiento

## 🏗️ Arquitectura del Proyecto

```
appm/
├── src/
│   ├── components/          # Componentes UI reutilizables
│   │   ├── common/          # Componentes genéricos
│   │   ├── auth/            # Componentes de autenticación
│   │   ├── admin/           # Componentes específicos para admin
│   │   ├── technician/      # Componentes específicos para técnicos
│   │   └── general/         # Componentes para usuarios generales
│   ├── screens/             # Pantallas de la aplicación
│   │   ├── auth/            # Login y registro
│   │   ├── admin/           # Pantallas de administrador
│   │   ├── technician/      # Pantallas de técnicos
│   │   └── general/         # Pantallas generales
│   ├── navigation/          # Configuración de navegación
│   ├── services/            # Servicios API (Supabase)
│   ├── contexts/            # Contextos de React
│   ├── utils/               # Utilidades y helpers
│   ├── types/               # Definiciones TypeScript
│   └── hooks/               # Hooks personalizados
├── App.tsx                  # Punto de entrada principal
├── package.json             # Dependencias del proyecto
└── README.md                # Documentación
```

## 🚀 Configuración del Entorno

### Prerrequisitos
- Node.js 18+
- Expo CLI
- React Native development environment

### Instalación
```bash
# Clonar el proyecto
git clone <repository-url>
cd appm

# Instalar dependencias
npm install

# Iniciar el servidor de desarrollo
npm start
```

### Variables de Entorno
Crear un archivo `.env` en la raíz del proyecto:
```env
SUPABASE_URL=tu_supabase_url
SUPABASE_ANON_KEY=tu_supabase_anon_key
```

## 📚 Tecnologías Utilizadas

### Core
- **React Native** - Framework principal
- **Expo** - Plataforma de desarrollo
- **TypeScript** - Tipado estático

### Navegación
- **React Navigation** - Navegación entre pantallas
- **React Native Screens** - Optimización de navegación
- **Safe Area Context** - Manejo de áreas seguras

### UI/UX
- **React Native Paper** - Componentes UI
- **React Native Vector Icons** - Iconos
- **React Native Reanimated** - Animaciones
- **React Native Gesture Handler** - Gestos

### Backend & Datos
- **Supabase** - Base de datos y autenticación
- **AsyncStorage** - Almacenamiento local

### Funcionalidades Especiales
- **Expo Notifications** - Notificaciones push
- **Expo Location** - Geolocalización
- **React Native Maps** - Mapas
- **React Native Chart Kit** - Gráficas
- **React Native PDF** - Visualización de PDFs
- **React Native Image Picker** - Selección de imágenes

## 🔧 Configuración de Supabase

### Tablas Principales
- `users` - Información de usuarios y roles
- `equipment` - Catálogo de equipos
- `maintenance` - Registros de mantenimiento
- `installations` - Registros de instalaciones
- `orders` - Órdenes de compra
- `tickets` - Sistema de tickets
- `notifications` - Notificaciones push

### Configuración de Autenticación
1. Habilitar email/password authentication
2. Configurar redirecciones para móviles
3. Establecer políticas RLS para cada tabla

## 📱 Flujo de Usuarios

### 1. Login
- Usuario ingresa email y contraseña
- Sistema detecta automáticamente el tipo de usuario
- Redirige al dashboard correspondiente

### 2. Cliente Administrador
- Acceso a dashboard completo con estadísticas
- Gestión de activos, mantenimientos, montajes
- Creación y gestión de tickets
- Acceso a órdenes de compra

### 3. Cliente Técnico
- Vista de equipos asignados
- Creación de tickets para sus equipos
- Seguimiento de estado de solicitudes

### 4. Usuario General
- Información limitada de la empresa
- Catálogo público de equipos
- Contacto vía WhatsApp

## 🔔 Sistema de Notificaciones

### Tipos de Notificaciones
- **Tickets**: Creación y resolución
- **Mantenimiento**: Programación y recordatorios
- **Certificación**: Vencimientos y renovaciones
- **General**: Comunicados importantes

### Configuración
- Permisos solicitados al iniciar la app
- Manejo de notificaciones en foreground/background
- Badge count para notificaciones no leídas

## 📍 Geolocalización (Futuro)

### Funcionalidades Planeadas
- Tracking en tiempo real de equipos
- Historial de ubicaciones
- Visualización en mapa interactivo
- Geofencing para alertas

## 🎨 UI/UX Guidelines

### Principios de Diseño
- **Consistencia**: Mismo lenguaje visual en todas las pantallas
- **Accesibilidad**: Contraste adecuado, tamaños de fuente legibles
- **Intuitiva**: Navegación clara y predecible
- **Responsiva**: Adaptación a diferentes tamaños de pantalla

### Paleta de Colores
- **Primary**: #007AFF (Azul)
- **Success**: #34C759 (Verde)
- **Warning**: #FF9500 (Naranja)
- **Error**: #FF3B30 (Rojo)
- **Neutral**: #8E8E93 (Gris)

## 🧪 Testing

### Estrategia de Testing
- Unit tests para lógica de negocio
- Integration tests para servicios
- E2E tests para flujos críticos
- Visual regression testing

## 📦 Build y Deploy

### Desarrollo
```bash
npm start          # Iniciar development server
npm run android    # Correr en Android
npm run ios        # Correr en iOS
npm run web        # Correr en Web
```

### Producción
```bash
expo build:android    # Build para Android
expo build:ios        # Build para iOS
```

## 🤝 Contribución

1. Fork del proyecto
2. Crear feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push al branch (`git push origin feature/amazing-feature`)
5. Abrir Pull Request

## 📄 Licencia

Este proyecto está bajo licencia MIT - ver archivo [LICENSE](LICENSE) para detalles.

## 📞 Soporte

Para soporte técnico o preguntas:
- Email: support@equiposindustriales.com
- WhatsApp: +1 234 567 8900
- Documentación: [Wiki del Proyecto](link-to-wiki)

---

**Nota**: Esta aplicación está diseñada para complementar el sistema web existente, proporcionando acceso móvil a las funcionalidades clave para diferentes tipos de usuarios.
