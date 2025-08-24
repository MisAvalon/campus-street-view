import React from 'react'

const NavigationArrows = ({ onNavigate, canGoNext, canGoPrev }) => {
  return (
    <div className="navigation-arrows">
      <button
        className="nav-arrow"
        onClick={() => onNavigate('prev')}
        disabled={!canGoPrev}
        style={{
          opacity: canGoPrev ? 1 : 0.5,
          cursor: canGoPrev ? 'pointer' : 'not-allowed'
        }}
        title="Ubicación anterior"
      >
        ←
      </button>
      
      <button
        className="nav-arrow"
        onClick={() => onNavigate('next')}
        disabled={!canGoNext}
        style={{
          opacity: canGoNext ? 1 : 0.5,
          cursor: canGoNext ? 'pointer' : 'not-allowed'
        }}
        title="Siguiente ubicación"
      >
        →
      </button>
    </div>
  )
}

export default NavigationArrows
