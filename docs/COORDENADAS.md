# Guía de Coordenadas para Hotspots

## Sistema de Coordenadas Esféricas

En panoramas 360°, usamos coordenadas esféricas para posicionar hotspots:

### Yaw (Azimut)
- **Rango**: -180° a +180°
- **Dirección**: Horizontal (izquierda-derecha)
- **0°**: Norte (frente)
- **90°**: Este (derecha)
- **180°/-180°**: Sur (atrás)
- **-90°**: Oeste (izquierda)

### Pitch (Elevación)
- **Rango**: -90° a +90°
- **Dirección**: Vertical (arriba-abajo)
- **0°**: Horizonte
- **90°**: Cenit (arriba)
- **-90°**: Nadir (abajo)

## Formatos de Coordenadas Soportados

### 1. Formato Explícito
```
yaw:45,pitch:0
yaw:-90,pitch:15
yaw:180,pitch:-30
```

### 2. Formato Simplificado
```
45,0      # yaw=45, pitch=0
-90,15    # yaw=-90, pitch=15
180,-30   # yaw=180, pitch=-30
```

### 3. Solo Yaw
```
45        # yaw=45, pitch=0
-90       # yaw=-90, pitch=0
```

## Cómo Determinar Coordenadas

### Método 1: Herramienta Integrada
1. Abre la aplicación
2. Presiona `Ctrl+Alt+I` para abrir el inspector
3. Haz clic donde quieres el hotspot
4. Anota las coordenadas que aparecen

### Método 2: Herramientas Online
- **Pannellum Editor**: https://pannellum.org/documentation/examples/editor/
- **Marzipano Tool**: https://www.marzipano.net/tool/

### Método 3: Cálculo Manual
```javascript
// Ejemplo: hotspot a 45° a la derecha y nivel del horizonte
const yaw = 45    // 45° a la derecha del norte
const pitch = 0   // Nivel del horizonte

// Ejemplo: hotspot atrás y ligeramente arriba
const yaw = 180   // 180° (atrás)
const pitch = 15  // 15° arriba del horizonte
```

## Posiciones Comunes

### Puntos Cardinales
```
Norte (frente):     yaw:0,   pitch:0
Este (derecha):     yaw:90,  pitch:0
Sur (atrás):        yaw:180, pitch:0
Oeste (izquierda):  yaw:-90, pitch:0
```

### Posiciones Intermedias
```
Noreste:  yaw:45,  pitch:0
Sureste:  yaw:135, pitch:0
Suroeste: yaw:-135, pitch:0
Noroeste: yaw:-45, pitch:0
```

### Posiciones Verticales
```
Arriba:     yaw:0, pitch:90
Abajo:      yaw:0, pitch:-90
45° arriba: yaw:0, pitch:45
```

## Ejemplos Prácticos

### Biblioteca (frente, nivel horizonte)
```
coordenadas: "yaw:0,pitch:0"
```

### Árbol (derecha, ligeramente arriba)
```
coordenadas: "yaw:90,pitch:10"
```

### Cafetería (atrás, nivel horizonte)
```
coordenadas: "yaw:180,pitch:0"
```

### Avispa (izquierda, arriba)
```
coordenadas: "yaw:-90,pitch:30"
```

## Consejos para Posicionamiento

### 1. Usar Referencias
- Identifica puntos cardinales en tu panorama
- Usa edificios o elementos distintivos como referencia
- Divide el panorama en sectores (N, NE, E, SE, S, SW, W, NW)

### 2. Ajuste Fino
- Comienza con coordenadas aproximadas
- Usa el inspector para ajustar precisamente
- Prueba diferentes valores hasta encontrar la posición exacta

### 3. Múltiples Hotspots
- Separa hotspots por al menos 20-30° para evitar superposición
- Usa diferentes alturas (pitch) para organizar verticalmente
- Considera la jerarquía visual de los elementos

### 4. Validación
- Las coordenadas deben estar en rangos válidos
- Yaw: -180° a +180°
- Pitch: -90° a +90°
- La aplicación validará automáticamente

## Herramientas de Conversión

### Coordenadas de Pantalla a Esféricas
```javascript
// Si tienes coordenadas de pantalla (x, y)
const screenX = 800  // píxeles desde la izquierda
const screenY = 400  // píxeles desde arriba
const screenWidth = 1600
const screenHeight = 800

const yaw = (screenX / screenWidth) * 360 - 180
const pitch = 90 - (screenY / screenHeight) * 180
```

### Coordenadas Esféricas a 3D
```javascript
// Para posicionamiento en A-Frame
const radius = 450
const yawRad = (yaw * Math.PI) / 180
const pitchRad = (pitch * Math.PI) / 180

const x = radius * Math.cos(pitchRad) * Math.sin(yawRad)
const y = radius * Math.sin(pitchRad)
const z = radius * Math.cos(pitchRad) * Math.cos(yawRad)
```

## Solución de Problemas

### Hotspot no aparece
- Verifica que las coordenadas estén en rangos válidos
- Confirma que el archivo de imagen coincida con `ubicacion`
- Revisa la consola del navegador para errores

### Hotspot en posición incorrecta
- Usa el inspector para verificar coordenadas actuales
- Ajusta gradualmente los valores
- Considera que el panorama puede estar rotado

### Múltiples hotspots superpuestos
- Separa por al menos 20° en yaw
- Usa diferentes valores de pitch
- Considera el tamaño visual de cada elemento
