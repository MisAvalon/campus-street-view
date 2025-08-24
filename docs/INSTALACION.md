# Guía de Instalación - Campus Street View

## Requisitos Previos

### 1. Node.js y npm
- **Descargar**: https://nodejs.org/
- **Versión mínima**: Node.js 16.x
- **Verificar instalación**:
  ```bash
  node --version
  npm --version
  ```

### 2. Editor de código (opcional)
- **VS Code**: https://code.visualstudio.com/
- **Sublime Text**: https://www.sublimetext.com/
- **Atom**: https://atom.io/

## Instalación Paso a Paso

### 1. Clonar o descargar el proyecto
```bash
# Si tienes Git
git clone <url-del-repositorio>
cd campus-street-view

# O descargar como ZIP y extraer
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Verificar estructura de archivos
```
campus-street-view/
├── src/                    # Código fuente
├── public/                 # Archivos públicos
│   └── panoramas/         # Imágenes 360°
├── data/                  # Datos de ejemplo
├── docs/                  # Documentación
└── package.json          # Configuración del proyecto
```

### 4. Ejecutar en desarrollo
```bash
npm run dev
```

### 5. Abrir en navegador
- URL: http://localhost:3000
- Navegador recomendado: Chrome, Firefox, Edge

## Configuración Inicial

### 1. Agregar imágenes panorámicas
1. Coloca tus imágenes 360° en `public/panoramas/`
2. Formatos soportados: .jpg, .png, .jpeg
3. Resolución recomendada: 4096x2048
4. Proyección: Equirectangular

### 2. Preparar datos
1. Usa el archivo `data/ejemplo_datos.csv` como plantilla
2. O crea un archivo Excel con la estructura requerida
3. Incluye coordenadas para cada hotspot

### 3. Cargar datos en la aplicación
1. Abre la aplicación en el navegador
2. Haz clic en "📁 Cargar datos (Excel/CSV)"
3. Selecciona tu archivo de datos
4. Los hotspots aparecerán automáticamente

## Estructura de Datos Requerida

### Columnas obligatorias:
- `id`: Identificador único
- `nombre`: Nombre del lugar/objeto
- `ubicacion`: Nombre del archivo de imagen
- `descripcion`: Descripción detallada
- `tipo`: Categoría (edificio, arbol, ave, etc.)
- `coordenadas`: Posición en formato "yaw:45,pitch:0"
- `informacionAdicional`: Datos extra (opcional)

### Ejemplo:
```csv
id,nombre,ubicacion,descripcion,tipo,coordenadas,informacionAdicional
biblioteca,Biblioteca Central,biblioteca.jpg,Biblioteca principal del campus,edificio,"yaw:0,pitch:0",Horario: 8:00-22:00
ceiba,Árbol de Ceiba,biblioteca.jpg,Majestuoso árbol de Ceiba,arbol,"yaw:90,pitch:10",Especie: Ceiba pentandra
```

## Solución de Problemas Comunes

### Error: "npm no se reconoce"
- **Solución**: Instalar Node.js desde https://nodejs.org/
- **Verificar**: `node --version` y `npm --version`

### Error: "Cannot find module"
- **Solución**: Ejecutar `npm install` nuevamente
- **Verificar**: Que estés en el directorio correcto

### Error: "Port 3000 is already in use"
- **Solución**: Cambiar puerto en `vite.config.js`
- **Alternativa**: Matar proceso en puerto 3000

### Imágenes no se cargan
- **Verificar**: Formato JPG/PNG
- **Verificar**: Proyección equirectangular
- **Verificar**: Ruta correcta en `public/panoramas/`

### Hotspots no aparecen
- **Verificar**: Formato de coordenadas
- **Verificar**: Que `ubicacion` coincida con archivo
- **Verificar**: Consola del navegador para errores

## Comandos Útiles

### Desarrollo
```bash
npm run dev          # Servidor de desarrollo
npm run build        # Construir para producción
npm run preview      # Previsualizar build
```

### Mantenimiento
```bash
npm update           # Actualizar dependencias
npm audit            # Verificar vulnerabilidades
npm audit fix        # Corregir vulnerabilidades
```

## Configuración Avanzada

### Variables de entorno
Crear archivo `.env`:
```env
VITE_APP_TITLE=Campus Street View
VITE_APP_DESCRIPTION=Explora tu campus en 360°
```

### Personalización de estilos
Editar `src/index.css` para cambiar apariencia.

### Agregar funcionalidades
- Modificar componentes en `src/components/`
- Agregar utilidades en `src/utils/`
- Actualizar lógica principal en `src/App.jsx`

## Despliegue

### Build para producción
```bash
npm run build
```

### Servir archivos estáticos
- Copiar carpeta `dist/` a tu servidor web
- Configurar servidor para servir archivos estáticos
- Asegurar que todas las rutas redirijan a `index.html`

### Plataformas de despliegue
- **Netlify**: Arrastrar carpeta `dist/`
- **Vercel**: Conectar repositorio Git
- **GitHub Pages**: Configurar en Settings > Pages
- **Firebase Hosting**: Usar Firebase CLI

## Soporte

### Documentación adicional
- `README.md`: Documentación principal
- `docs/COORDENADAS.md`: Guía de coordenadas
- `docs/INSTALACION.md`: Esta guía

### Recursos útiles
- **A-Frame**: https://aframe.io/docs/
- **React**: https://react.dev/
- **Vite**: https://vitejs.dev/

### Comunidad
- GitHub Issues para reportar bugs
- Pull Requests para contribuciones
- Documentación en constante actualización

---

¡Listo para explorar tu campus en 360°! 🎓
