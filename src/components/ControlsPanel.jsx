import React from 'react'

const ControlsPanel = ({ onFileUpload, currentLocation, totalLocations, locationData }) => {
  const handleFileChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      onFileUpload(file)
    }
  }

  return (
    <div className="controls-panel">
      <h3>Campus Street View</h3>
      
      <div className="file-upload">
        <input
          type="file"
          id="data-file"
          accept=".xlsx,.csv"
          onChange={handleFileChange}
        />
        <label htmlFor="data-file">
          📁 Cargar datos (Excel/CSV)
        </label>
      </div>

      <div className="location-info">
        <h4>Ubicación actual: {currentLocation + 1} de {totalLocations}</h4>
        
        {locationData.length > 0 && (
          <div>
            <p><strong>Puntos de interés:</strong> {locationData.length}</p>
            <ul style={{ marginTop: '5px', paddingLeft: '15px' }}>
              {locationData.map((item, index) => (
                <li key={index} style={{ fontSize: '12px', marginBottom: '2px' }}>
                  {item.nombre} ({item.tipo})
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <div style={{ marginTop: '10px', fontSize: '12px', opacity: 0.8 }}>
        <p>💡 Haz clic en los puntos azules para ver información</p>
        <p>🖱️ Arrastra para rotar la vista</p>
        <p>📱 Usa las flechas para navegar</p>
      </div>
    </div>
  )
}

export default ControlsPanel
