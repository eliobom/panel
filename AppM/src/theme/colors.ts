// 🎨 Tema de Colores - Diseño Moderno y Profesional
export const colors = {
  // Colores principales - Teal/Cyan
  primary: '#0f766e',      // Teal oscuro (header, botones principales)
  primaryLight: '#14b8a6', // Teal más claro (acentos)
  primaryDark: '#0d4f4a',  // Teal muy oscuro
  
  // Colores de fondo
  background: '#f8fafc',   // Gris muy claro (fondo principal)
  surface: '#ffffff',      // Blanco (cards, inputs)
  surfaceBorder: '#e2e8f0', // Gris claro (bordes)
  
  // Colores de texto
  text: {
    primary: '#1e293b',    // Gris oscuro (títulos principales)
    secondary: '#374151',  // Gris medio (subtítulos)
    tertiary: '#64748b',   // Gris claro (texto secundario)
    quaternary: '#94a3b8', // Gris muy claro (placeholder)
    inverse: '#ffffff',    // Blanco (texto sobre fondos oscuros)
  },
  
  // Colores de estado
  status: {
    success: '#10b981',    // Verde (disponible, completado)
    warning: '#f59e0b',    // Ámbar (en certificación, pendiente)
    info: '#3b82f6',       // Azul (activo, información)
    error: '#ef4444',      // Rojo (mantenimiento, error)
    neutral: '#6b7280',    // Gris (desconocido)
  },
  
  // Sombras y elevaciones
  shadow: {
    light: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.1,
      shadowRadius: 2,
      elevation: 2,
    },
    medium: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 4,
    },
    strong: {
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.15,
      shadowRadius: 8,
      elevation: 8,
    },
  },
  
  // Gradientes
  gradients: {
    primary: ['#0f766e', '#14b8a6'],
    surface: ['#ffffff', '#f8fafc'],
  },
};

// Tipografía
export const typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    color: colors.text.primary,
  },
  h2: {
    fontSize: 24,
    fontWeight: '600' as const,
    color: colors.text.primary,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    color: colors.text.primary,
  },
  body: {
    fontSize: 16,
    fontWeight: '500' as const,
    color: colors.text.secondary,
  },
  caption: {
    fontSize: 14,
    fontWeight: '400' as const,
    color: colors.text.tertiary,
  },
  small: {
    fontSize: 12,
    fontWeight: '500' as const,
    color: colors.text.quaternary,
  },
};

// Espaciado
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Bordes
export const borders = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  full: 9999,
};
