import React, { useState, useEffect } from 'react'
import { Entity, Scene } from 'aframe-react'
import PanoramaViewer from './components/PanoramaViewer'
import ControlsPanel from './components/ControlsPanel'
import InfoPanel from './components/InfoPanel'
import NavigationArrows from './components/NavigationArrows'
import { loadLocationData } from './utils/dataLoader'
import { convertSphericalToScreen } from './utils/coordinates'

function App() {
  const [currentLocation, setCurrentLocation] = useState(0)
  const [locationData, setLocationData] = useState([])
  const [selectedHotspot, setSelectedHotspot] = useState(null)
  const [showInfo, setShowInfo] = useState(false)
  const [panoramaImages, setPanoramaImages] = useState([])

  // Cargar datos de ejemplo al iniciar
  useEffect(() => {
    loadSampleData()
  }, [])

  const loadSampleData = () => {
    // Datos de ejemplo - en producción esto vendría del Excel
    const sampleData = [
      {
        id: 'biblioteca',
        nombre: 'Biblioteca Central',
        ubicacion: 'biblioteca.jpg',
        descripcion: 'Biblioteca principal del campus con más de 50,000 volúmenes.',
        tipo: 'edificio',
        coordenadas: { yaw: 45, pitch: 0 },
        informacionAdicional: 'Horario: Lunes a Viernes 8:00-22:00'
      },
      {
        id: 'ceiba',
        nombre: 'Árbol de Ceiba',
        ubicacion: 'biblioteca.jpg',
        descripcion: 'Majestuoso árbol de Ceiba con más de 100 años de antigüedad.',
        tipo: 'arbol',
        coordenadas: { yaw: 180, pitch: -10 },
        informacionAdicional: 'Especie: Ceiba pentandra, Altura: 25m'
      },
      {
        id: 'cafeteria',
        nombre: 'Cafetería Estudiantil',
        ubicacion: 'biblioteca.jpg',
        descripcion: 'Cafetería principal donde los estudiantes pueden comer y socializar.',
        tipo: 'edificio',
        coordenadas: { yaw: 270, pitch: 0 },
        informacionAdicional: 'Horario: Lunes a Viernes 7:00-20:00'
      }
    ]

    setLocationData(sampleData)
    
    // Imágenes de ejemplo (reemplazar con tus imágenes reales)
    setPanoramaImages([
      '/panoramas/biblioteca.jpg',
      '/panoramas/patio.jpg',
      '/panoramas/entrada.jpg'
    ])
  }

  const handleFileUpload = async (file) => {
    try {
      const data = await loadLocationData(file)
      setLocationData(data)
      console.log('Datos cargados:', data)
    } catch (error) {
      console.error('Error al cargar archivo:', error)
      alert('Error al cargar el archivo. Verifica que sea un Excel o CSV válido.')
    }
  }

  const handleHotspotClick = (hotspot) => {
    setSelectedHotspot(hotspot)
    setShowInfo(true)
  }

  const handleNavigation = (direction) => {
    const newLocation = direction === 'next' 
      ? (currentLocation + 1) % panoramaImages.length
      : (currentLocation - 1 + panoramaImages.length) % panoramaImages.length
    
    setCurrentLocation(newLocation)
    setShowInfo(false)
    setSelectedHotspot(null)
  }

  const currentImage = panoramaImages[currentLocation] || '/panoramas/biblioteca.jpg'
  const currentLocationData = locationData.filter(item => 
    item.ubicacion === panoramaImages[currentLocation]?.split('/').pop()
  )

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      <Scene
        embedded
        vr-mode-ui="enabled: false"
        loading-screen="enabled: false"
        inspector="url: https://cdn.jsdelivr.net/gh/aframevr/aframe-inspector@master/dist/aframe-inspector.min.js"
      >
        <PanoramaViewer
          imageSrc={currentImage}
          hotspots={currentLocationData}
          onHotspotClick={handleHotspotClick}
        />
      </Scene>

      <div className="ui-overlay">
        <ControlsPanel
          onFileUpload={handleFileUpload}
          currentLocation={currentLocation}
          totalLocations={panoramaImages.length}
          locationData={currentLocationData}
        />

        <InfoPanel
          hotspot={selectedHotspot}
          isVisible={showInfo}
          onClose={() => setShowInfo(false)}
        />

        <NavigationArrows
          onNavigate={handleNavigation}
          canGoNext={panoramaImages.length > 1}
          canGoPrev={panoramaImages.length > 1}
        />
      </div>
    </div>
  )
}

export default App
