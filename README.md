# Campus Street View - MVP

Aplicación web interactiva tipo Street View para explorar el campus universitario usando fotos panorámicas 360° y datos contextuales.

## 🚀 Características

- **Visualización 360°**: Explora panoramas del campus con controles intuitivos
- **Hotspots interactivos**: Puntos de interés con información contextual
- **Carga de datos**: Importa información desde archivos Excel (.xlsx) o CSV
- **Navegación**: Mueve entre diferentes ubicaciones del campus
- **Información detallada**: Popups con descripciones, horarios y datos adicionales
- **Responsive**: Funciona en desktop y dispositivos móviles

## 🛠️ Stack Tecnológico

- **Frontend**: React 18 + Vite
- **3D/VR**: A-Frame (WebVR)
- **Procesamiento de datos**: SheetJS (Excel) + PapaParse (CSV)
- **Estilos**: CSS puro con diseño responsive

## 📁 Estructura del Proyecto

```
campus-street-view/
├── src/
│   ├── components/
│   │   ├── PanoramaViewer.jsx    # Visor principal 360°
│   │   ├── ControlsPanel.jsx     # Panel de controles
│   │   ├── InfoPanel.jsx         # Panel de información
│   │   └── NavigationArrows.jsx  # Flechas de navegación
│   ├── utils/
│   │   ├── dataLoader.js         # Carga de Excel/CSV
│   │   └── coordinates.js        # Utilidades de coordenadas
│   ├── App.jsx                   # Componente principal
│   └── main.jsx                  # Punto de entrada
├── public/
│   └── panoramas/                # Imágenes 360° del campus
├── data/
│   └── ejemplo_datos.csv         # Ejemplo de estructura de datos
└── package.json
```

## 🚀 Instalación y Uso

### 1. Instalar dependencias
```bash
npm install
```

### 2. Agregar imágenes panorámicas
Coloca tus imágenes 360° en la carpeta `public/panoramas/`:
- Formato: JPG o PNG
- Resolución: Mínimo 2048x1024, recomendado 4096x2048
- Proyección: Equirectangular

### 3. Ejecutar en desarrollo
```bash
npm run dev
```

### 4. Construir para producción
```bash
npm run build
```

## 📊 Estructura de Datos

### Formato Excel/CSV requerido:

| Campo | Descripción | Ejemplo |
|-------|-------------|---------|
| `id` | Identificador único | `biblioteca` |
| `nombre` | Nombre del lugar/objeto | `Biblioteca Central` |
| `ubicacion` | Archivo de imagen | `biblioteca.jpg` |
| `descripcion` | Descripción detallada | `Biblioteca principal del campus...` |
| `tipo` | Categoría | `edificio`, `arbol`, `ave`, etc. |
| `coordenadas` | Posición en la imagen | `yaw:45,pitch:0` o `45,0` |
| `informacionAdicional` | Datos extra | `Horario: 8:00-22:00` |

### Formatos de coordenadas soportados:
- `yaw:45,pitch:0` - Formato explícito
- `45,0` - Formato simplificado (yaw,pitch)
- `45` - Solo yaw (pitch = 0)

## 🎯 Cómo marcar hotspots en imágenes 360°

### Método 1: Herramientas online
1. **Pannellum**: https://pannellum.org/documentation/examples/editor/
2. **Marzipano**: https://www.marzipano.net/tool/
3. **A-Frame Inspector**: Presiona `Ctrl+Alt+I` en la aplicación

### Método 2: Cálculo manual
```javascript
// Coordenadas esféricas
const yaw = 45    // Ángulo horizontal (-180 a 180)
const pitch = 0   // Ángulo vertical (-90 a 90)
```

### Método 3: Herramienta integrada
1. Abre la aplicación
2. Presiona `Ctrl+Alt+I` para abrir el inspector
3. Haz clic en la imagen donde quieres el hotspot
4. Anota las coordenadas que aparecen

## 🔧 Personalización

### Agregar nuevos tipos de hotspots
```javascript
// En InfoPanel.jsx
const getTipoIcon = (tipo) => {
  switch (tipo.toLowerCase()) {
    case 'nuevo_tipo':
      return '🆕'
    // ... otros casos
  }
}
```

### Modificar estilos
Edita `src/index.css` para personalizar la apariencia.

### Agregar funcionalidades
- Geolocalización: Integrar con Google Maps API
- Audio: Agregar narraciones de audio
- VR: Habilitar modo realidad virtual
- Analytics: Seguimiento de uso

## 📱 Compatibilidad

- **Desktop**: Chrome, Firefox, Safari, Edge
- **Móvil**: iOS Safari, Chrome Mobile
- **VR**: Oculus Quest, HTC Vive (con WebVR habilitado)

## 🚀 Escalabilidad

### Para múltiples campus:
1. Organizar imágenes por campus
2. Agregar selector de campus
3. Implementar base de datos

### Para muchas imágenes:
1. Lazy loading de panoramas
2. Compresión de imágenes
3. CDN para distribución

### Para datos complejos:
1. Base de datos PostgreSQL/MongoDB
2. API REST para datos dinámicos
3. Sistema de autenticación

## 🐛 Solución de Problemas

### Imagen no se carga
- Verifica que la imagen esté en `public/panoramas/`
- Confirma formato JPG/PNG
- Revisa que sea equirectangular

### Hotspots no aparecen
- Verifica formato de coordenadas
- Confirma que `ubicacion` coincida con el archivo
- Revisa la consola del navegador

### Error al cargar Excel/CSV
- Verifica estructura de columnas
- Confirma formato de archivo
- Revisa que no haya caracteres especiales

## 📄 Licencia

Este proyecto es de código abierto para uso educativo.

## 🤝 Contribuciones

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**Desarrollado para exploración interactiva del campus universitario** 🎓
