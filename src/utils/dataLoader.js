import * as XLSX from 'xlsx'
import Papa from 'papaparse'

/**
 * Carga datos desde un archivo Excel (.xlsx) o CSV
 * @param {File} file - Archivo a procesar
 * @returns {Promise<Array>} Array de objetos con los datos procesados
 */
export const loadLocationData = async (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    
    reader.onload = (e) => {
      try {
        const data = e.target.result
        let processedData = []
        
        if (file.name.endsWith('.xlsx')) {
          processedData = processExcelFile(data)
        } else if (file.name.endsWith('.csv')) {
          processedData = processCSVFile(data)
        } else {
          throw new Error('Formato de archivo no soportado. Use .xlsx o .csv')
        }
        
        resolve(processedData)
      } catch (error) {
        reject(error)
      }
    }
    
    reader.onerror = () => reject(new Error('Error al leer el archivo'))
    
    if (file.name.endsWith('.xlsx')) {
      reader.readAsArrayBuffer(file)
    } else {
      reader.readAsText(file)
    }
  })
}

/**
 * Procesa archivo Excel
 * @param {ArrayBuffer} data - Datos del archivo
 * @returns {Array} Datos procesados
 */
const processExcelFile = (data) => {
  const workbook = XLSX.read(data, { type: 'array' })
  const sheetName = workbook.SheetNames[0]
  const worksheet = workbook.Sheets[sheetName]
  
  // Convertir a JSON
  const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 })
  
  if (jsonData.length < 2) {
    throw new Error('El archivo debe tener al menos una fila de encabezados y una fila de datos')
  }
  
  const headers = jsonData[0]
  const rows = jsonData.slice(1)
  
  return rows.map((row, index) => {
    const item = {}
    
    headers.forEach((header, colIndex) => {
      const value = row[colIndex] || ''
      const normalizedHeader = normalizeHeader(header)
      item[normalizedHeader] = value
    })
    
    // Procesar coordenadas si existen
    if (item.coordenadas) {
      item.coordenadas = parseCoordinates(item.coordenadas)
    }
    
    // Asignar ID si no existe
    if (!item.id) {
      item.id = `item_${index}`
    }
    
    return item
  })
}

/**
 * Procesa archivo CSV
 * @param {string} data - Datos del archivo
 * @returns {Array} Datos procesados
 */
const processCSVFile = (data) => {
  return new Promise((resolve, reject) => {
    Papa.parse(data, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => {
        try {
          const processedData = results.data.map((row, index) => {
            const item = {}
            
            Object.keys(row).forEach(key => {
              const normalizedKey = normalizeHeader(key)
              item[normalizedKey] = row[key] || ''
            })
            
            // Procesar coordenadas si existen
            if (item.coordenadas) {
              item.coordenadas = parseCoordinates(item.coordenadas)
            }
            
            // Asignar ID si no existe
            if (!item.id) {
              item.id = `item_${index}`
            }
            
            return item
          })
          
          resolve(processedData)
        } catch (error) {
          reject(error)
        }
      },
      error: (error) => {
        reject(new Error(`Error al procesar CSV: ${error.message}`))
      }
    })
  })
}

/**
 * Normaliza los nombres de las columnas
 * @param {string} header - Nombre de la columna
 * @returns {string} Nombre normalizado
 */
const normalizeHeader = (header) => {
  if (!header) return 'columna'
  
  return header
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_|_$/g, '')
}

/**
 * Parsea coordenadas desde string a objeto
 * @param {string} coordString - String con coordenadas (ej: "45,0" o "yaw:45,pitch:0")
 * @returns {Object} Objeto con yaw y pitch
 */
const parseCoordinates = (coordString) => {
  if (!coordString) return { yaw: 0, pitch: 0 }
  
  const str = coordString.toString().trim()
  
  // Formato "yaw:45,pitch:0"
  if (str.includes('yaw:') || str.includes('pitch:')) {
    const yawMatch = str.match(/yaw:([-\d.]+)/)
    const pitchMatch = str.match(/pitch:([-\d.]+)/)
    
    return {
      yaw: yawMatch ? parseFloat(yawMatch[1]) : 0,
      pitch: pitchMatch ? parseFloat(pitchMatch[1]) : 0
    }
  }
  
  // Formato "45,0" (yaw,pitch)
  const parts = str.split(',').map(p => p.trim())
  if (parts.length >= 2) {
    return {
      yaw: parseFloat(parts[0]) || 0,
      pitch: parseFloat(parts[1]) || 0
    }
  }
  
  // Formato "45" (solo yaw)
  if (parts.length === 1) {
    return {
      yaw: parseFloat(parts[0]) || 0,
      pitch: 0
    }
  }
  
  return { yaw: 0, pitch: 0 }
}

/**
 * Valida la estructura de datos requerida
 * @param {Array} data - Datos a validar
 * @returns {boolean} True si es válido
 */
export const validateDataStructure = (data) => {
  if (!Array.isArray(data) || data.length === 0) {
    return false
  }
  
  const requiredFields = ['nombre', 'ubicacion']
  const firstItem = data[0]
  
  return requiredFields.every(field => firstItem.hasOwnProperty(field))
}
