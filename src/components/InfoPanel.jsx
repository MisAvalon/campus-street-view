import React from 'react'

const InfoPanel = ({ hotspot, isVisible, onClose }) => {
  if (!isVisible || !hotspot) return null

  const getTipoIcon = (tipo) => {
    switch (tipo.toLowerCase()) {
      case 'edificio':
        return '🏢'
      case 'arbol':
        return '🌳'
      case 'ave':
        return '🐦'
      case 'jardin':
        return '🌺'
      case 'cafeteria':
        return '☕'
      default:
        return '📍'
    }
  }

  return (
    <div className={`info-panel ${isVisible ? 'active' : ''}`}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
        <h3 style={{ margin: 0 }}>
          {getTipoIcon(hotspot.tipo)} {hotspot.nombre}
        </h3>
        <button
          onClick={onClose}
          style={{
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            padding: '0',
            width: '30px',
            height: '30px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          ✕
        </button>
      </div>

      <div className="location-info">
        <p><strong>Descripción:</strong></p>
        <p>{hotspot.descripcion}</p>
        
        {hotspot.informacionAdicional && (
          <>
            <p><strong>Información adicional:</strong></p>
            <p>{hotspot.informacionAdicional}</p>
          </>
        )}

        <p><strong>Tipo:</strong> {hotspot.tipo}</p>
        
        {hotspot.coordenadas && (
          <p><strong>Posición:</strong> Yaw: {hotspot.coordenadas.yaw}°, Pitch: {hotspot.coordenadas.pitch}°</p>
        )}
      </div>
    </div>
  )
}

export default InfoPanel
