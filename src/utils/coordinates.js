/**
 * Utilidades para manejo de coordenadas esféricas en panoramas 360°
 */

/**
 * Convierte coordenadas esféricas (yaw, pitch) a coordenadas de pantalla (x, y)
 * @param {number} yaw - Ángulo horizontal en grados (-180 a 180)
 * @param {number} pitch - Ángulo vertical en grados (-90 a 90)
 * @param {number} screenWidth - Ancho de la pantalla
 * @param {number} screenHeight - Alto de la pantalla
 * @returns {Object} Coordenadas de pantalla {x, y}
 */
export const convertSphericalToScreen = (yaw, pitch, screenWidth, screenHeight) => {
  // Normalizar yaw a 0-360
  const normalizedYaw = ((yaw + 180) % 360 + 360) % 360
  
  // Convertir a coordenadas de pantalla
  const x = (normalizedYaw / 360) * screenWidth
  const y = ((90 - pitch) / 180) * screenHeight
  
  return { x, y }
}

/**
 * Convierte coordenadas de pantalla a coordenadas esféricas
 * @param {number} x - Coordenada X de pantalla
 * @param {number} y - Coordenada Y de pantalla
 * @param {number} screenWidth - Ancho de la pantalla
 * @param {number} screenHeight - Alto de la pantalla
 * @returns {Object} Coordenadas esféricas {yaw, pitch}
 */
export const convertScreenToSpherical = (x, y, screenWidth, screenHeight) => {
  const yaw = (x / screenWidth) * 360 - 180
  const pitch = 90 - (y / screenHeight) * 180
  
  return { yaw, pitch }
}

/**
 * Convierte coordenadas esféricas a posición 3D en una esfera
 * @param {number} yaw - Ángulo horizontal en grados
 * @param {number} pitch - Ángulo vertical en grados
 * @param {number} radius - Radio de la esfera
 * @returns {Object} Posición 3D {x, y, z}
 */
export const sphericalToCartesian = (yaw, pitch, radius = 1) => {
  const yawRad = (yaw * Math.PI) / 180
  const pitchRad = (pitch * Math.PI) / 180
  
  const x = radius * Math.cos(pitchRad) * Math.sin(yawRad)
  const y = radius * Math.sin(pitchRad)
  const z = radius * Math.cos(pitchRad) * Math.cos(yawRad)
  
  return { x, y, z }
}

/**
 * Calcula la distancia angular entre dos puntos esféricos
 * @param {number} yaw1 - Yaw del primer punto
 * @param {number} pitch1 - Pitch del primer punto
 * @param {number} yaw2 - Yaw del segundo punto
 * @param {number} pitch2 - Pitch del segundo punto
 * @returns {number} Distancia en grados
 */
export const angularDistance = (yaw1, pitch1, yaw2, pitch2) => {
  const lat1 = (pitch1 * Math.PI) / 180
  const lat2 = (pitch2 * Math.PI) / 180
  const deltaLon = ((yaw2 - yaw1) * Math.PI) / 180
  
  const a = Math.sin(lat1) * Math.sin(lat2) + Math.cos(lat1) * Math.cos(lat2) * Math.cos(deltaLon)
  const c = Math.acos(Math.max(-1, Math.min(1, a)))
  
  return (c * 180) / Math.PI
}

/**
 * Valida si las coordenadas están dentro de rangos válidos
 * @param {number} yaw - Ángulo horizontal
 * @param {number} pitch - Ángulo vertical
 * @returns {boolean} True si las coordenadas son válidas
 */
export const validateCoordinates = (yaw, pitch) => {
  return yaw >= -180 && yaw <= 180 && pitch >= -90 && pitch <= 90
}

/**
 * Normaliza coordenadas a rangos estándar
 * @param {number} yaw - Ángulo horizontal
 * @param {number} pitch - Ángulo vertical
 * @returns {Object} Coordenadas normalizadas {yaw, pitch}
 */
export const normalizeCoordinates = (yaw, pitch) => {
  // Normalizar yaw a -180 a 180
  let normalizedYaw = yaw % 360
  if (normalizedYaw > 180) {
    normalizedYaw -= 360
  } else if (normalizedYaw < -180) {
    normalizedYaw += 360
  }
  
  // Limitar pitch a -90 a 90
  const normalizedPitch = Math.max(-90, Math.min(90, pitch))
  
  return { yaw: normalizedYaw, pitch: normalizedPitch }
}

/**
 * Calcula el punto medio entre dos coordenadas esféricas
 * @param {number} yaw1 - Yaw del primer punto
 * @param {number} pitch1 - Pitch del primer punto
 * @param {number} yaw2 - Yaw del segundo punto
 * @param {number} pitch2 - Pitch del segundo punto
 * @returns {Object} Punto medio {yaw, pitch}
 */
export const midpoint = (yaw1, pitch1, yaw2, pitch2) => {
  const lat1 = (pitch1 * Math.PI) / 180
  const lat2 = (pitch2 * Math.PI) / 180
  const deltaLon = ((yaw2 - yaw1) * Math.PI) / 180
  
  const Bx = Math.cos(lat2) * Math.cos(deltaLon)
  const By = Math.cos(lat2) * Math.sin(deltaLon)
  
  const midLat = Math.atan2(
    Math.sin(lat1) + Math.sin(lat2),
    Math.sqrt((Math.cos(lat1) + Bx) ** 2 + By ** 2)
  )
  
  const midLon = (yaw1 * Math.PI) / 180 + Math.atan2(By, Math.cos(lat1) + Bx)
  
  return {
    yaw: (midLon * 180) / Math.PI,
    pitch: (midLat * 180) / Math.PI
  }
}
