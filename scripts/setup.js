#!/usr/bin/env node

/**
 * Script de configuración inicial para Campus Street View
 * Ejecutar después de instalar Node.js y npm
 */

const fs = require('fs')
const path = require('path')

console.log('🎓 Configurando Campus Street View...\n')

// Crear directorios necesarios
const directories = [
  'public/panoramas',
  'data',
  'src/components',
  'src/utils'
]

directories.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true })
    console.log(`✅ Creado directorio: ${dir}`)
  } else {
    console.log(`📁 Directorio ya existe: ${dir}`)
  }
})

// Crear imagen de prueba si no existe
const testImagePath = 'public/panoramas/biblioteca.jpg'
if (!fs.existsSync(testImagePath)) {
  console.log('\n📸 Creando imagen de prueba...')
  console.log('   Para una experiencia completa, agrega tus propias imágenes 360° en:')
  console.log('   public/panoramas/')
  console.log('   Formato recomendado: JPG, 4096x2048, equirectangular')
}

console.log('\n🚀 Próximos pasos:')
console.log('1. npm install')
console.log('2. npm run dev')
console.log('3. Abrir http://localhost:3000')
console.log('4. Cargar archivo de datos desde data/ejemplo_datos.csv')
console.log('5. Agregar imágenes panorámicas en public/panoramas/')

console.log('\n📚 Documentación completa en README.md')
console.log('🎯 ¡Listo para explorar tu campus!')
