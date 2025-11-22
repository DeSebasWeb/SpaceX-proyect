# SpaceX Tracker

Aplicación web moderna para explorar y rastrear los lanzamientos de SpaceX, construida con React, Vite y Bootstrap 5.

## Características

- **Página Principal**: Muestra todos los lanzamientos pasados de SpaceX con estadísticas generales
- **Próximos Lanzamientos**: Visualiza los próximos lanzamientos con cuenta regresiva en tiempo real, Actualmente la api solo tiene informacion hasta el 2022
- **Información de Cohetes**: Explora la flota completa de cohetes de SpaceX (Falcon 9, Falcon Heavy, Starship)
- **Detalles de Lanzamientos**: Vista detallada de cada lanzamiento con videos, imágenes y enlaces
- **Búsqueda y Filtros**: Filtra lanzamientos por nombre, año y estado (exitoso/fallido/próximo)
- **Tema Oscuro Espacial**: Diseño moderno con gradientes y efectos visuales
- **Totalmente Responsive**: Optimizado para todos los dispositivos

## Tecnologías Utilizadas

- **React 18** - Biblioteca de UI
- **Vite** - Build tool y dev server
- **React Router DOM** - Navegación entre páginas
- **Bootstrap 5** - Framework CSS
- **React Bootstrap** - Componentes de Bootstrap para React
- **React Icons** - Iconos modernos
- **SpaceX API v4** - Datos en tiempo real de SpaceX


## Instalación

1. Clona el repositorio o descarga el proyecto

2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm run dev
```

4. Abre tu navegador en `http://localhost:5173`

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Vista previa de la build de producción

## Características Técnicas

### Consumo de API
La aplicación consume los siguientes endpoints de la SpaceX API v4:
- `/launches` - Todos los lanzamientos
- `/launches/past` - Lanzamientos pasados
- `/launches/upcoming` - Próximos lanzamientos
- `/launches/latest` - Último lanzamiento
- `/launches/next` - Próximo lanzamiento
- `/launches/:id` - Detalles de un lanzamiento
- `/rockets` - Información de cohetes

### Funcionalidades de Búsqueda y Filtrado
- Búsqueda por nombre de lanzamiento
- Filtro por año
- Filtro por estado (exitoso, fallido, próximo)
- Combinación de múltiples filtros

### Diseño y Estilos
- Gradiente espacial oscuro de fondo
- Cards con efecto glassmorphism
- Animaciones suaves y transiciones
- Hover effects en tarjetas
- Navegación con subrayado animado
- Scrollbar personalizado
- Responsive design con Bootstrap grid

### Componentes Destacados

**CountdownTimer**: Muestra una cuenta regresiva en tiempo real para próximos lanzamientos, actualizándose cada segundo.

**LaunchCard**: Card interactivo que muestra información resumida del lanzamiento con badges de estado.

**StatsSection**: Dashboard con estadísticas generales calculadas dinámicamente (total, exitosos, fallidos, tasa de éxito).

**SearchBar**: Barra de búsqueda integrada con múltiples filtros combinables.

## Navegación

La aplicación cuenta con las siguientes rutas:

- `/` - Página principal con todos los lanzamientos
- `/upcoming` - Próximos lanzamientos con countdown
- `/rockets` - Información de cohetes
- `/launch/:id` - Detalles completos de un lanzamiento específico

## Capturas de Funcionalidades

### Página Principal
- Estadísticas generales de todos los lanzamientos
- Grid responsive de cards de lanzamientos
- Barra de búsqueda y filtros

### Próximos Lanzamientos
- Cuenta regresiva en tiempo real para el próximo lanzamiento
- Lista de todos los lanzamientos programados

### Cohetes
- Información detallada de cada cohete
- Especificaciones técnicas
- Imágenes y enlaces externos

### Detalles de Lanzamiento
- Información completa del lanzamiento
- Video embebido de YouTube (si disponible)
- Galería de imágenes
- Enlaces a Wikipedia y artículos

## API de SpaceX

Esta aplicación utiliza la API pública de SpaceX v4:
- **Base URL**: https://api.spacexdata.com/v4/
- **Documentación**: https://github.com/r-spacex/SpaceX-API

## Mejoras Futuras

- Implementar Context API para gestión de estado global
- Agregar paginación para listas largas
- Implementar caché de datos para mejorar performance
- Agregar modo de visualización en lista/grid
- Implementar favoritos con localStorage
- Agregar más estadísticas y gráficos
- Modo claro/oscuro toggle
- Compartir lanzamientos en redes sociales
- Notificaciones para próximos lanzamientos

## Licencia

Este proyecto es de código abierto y está disponible para fines educativos.

## Créditos

- Datos proporcionados por [SpaceX API](https://github.com/r-spacex/SpaceX-API)
- Iconos de [React Icons](https://react-icons.github.io/react-icons/)
- UI construida con [Bootstrap 5](https://getbootstrap.com/)
