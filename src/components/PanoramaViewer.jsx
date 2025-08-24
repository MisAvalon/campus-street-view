import React, { useEffect, useRef } from 'react'
import { Entity } from 'aframe-react'

const PanoramaViewer = ({ imageSrc, hotspots = [], onHotspotClick }) => {
  const sceneRef = useRef()

  useEffect(() => {
    // Configurar controles de cámara
    if (sceneRef.current) {
      const camera = sceneRef.current.querySelector('[camera]')
      if (camera) {
        camera.setAttribute('look-controls', {
          enabled: true,
          reverseMouseDrag: false,
          reverseTouchDrag: false
        })
      }
    }
  }, [])

  const handleHotspotClick = (hotspot) => {
    onHotspotClick(hotspot)
  }

  return (
    <div ref={sceneRef}>
      {/* Cámara principal */}
      <Entity
        camera
        look-controls="enabled: true; reverseMouseDrag: false; reverseTouchDrag: false"
        position="0 0 0"
      />

      {/* Imagen panorámica 360° */}
      <Entity
        geometry={{
          primitive: 'sphere',
          radius: 500,
          segmentsWidth: 64,
          segmentsHeight: 64
        }}
        material={{
          shader: 'flat',
          src: imageSrc
        }}
        scale="-1 1 1"
      />

      {/* Hotspots interactivos */}
      {hotspots.map((hotspot, index) => (
        <Hotspot
          key={`${hotspot.id}-${index}`}
          hotspot={hotspot}
          onClick={() => handleHotspotClick(hotspot)}
        />
      ))}

      {/* Luz ambiental */}
      <Entity
        light={{
          type: 'ambient',
          color: '#ffffff',
          intensity: 0.6
        }}
      />
    </div>
  )
}

// Componente individual para cada hotspot
const Hotspot = ({ hotspot, onClick }) => {
  const { coordenadas } = hotspot
  
  // Convertir coordenadas esféricas a posición 3D
  const radius = 450 // Ligeramente dentro de la esfera
  const yawRad = (coordenadas.yaw * Math.PI) / 180
  const pitchRad = (coordenadas.pitch * Math.PI) / 180
  
  const x = radius * Math.cos(pitchRad) * Math.sin(yawRad)
  const y = radius * Math.sin(pitchRad)
  const z = radius * Math.cos(pitchRad) * Math.cos(yawRad)

  return (
    <Entity
      position={`${x} ${y} ${z}`}
      geometry={{
        primitive: 'sphere',
        radius: 5
      }}
      material={{
        color: '#007bff',
        transparent: true,
        opacity: 0.8
      }}
      animation={{
        property: 'scale',
        from: '1 1 1',
        to: '1.2 1.2 1.2',
        dur: 1000,
        loop: true,
        dir: 'alternate'
      }}
      class="clickable"
      events={{
        click: onClick
      }}
    >
      {/* Texto del hotspot */}
      <Entity
        position="0 10 0"
        text={{
          value: hotspot.nombre,
          color: '#ffffff',
          align: 'center',
          width: 100
        }}
        scale="10 10 10"
      />
    </Entity>
  )
}

export default PanoramaViewer
