import React from 'react'
import { Card } from './ui/card'
import { Button } from './ui/button'

export default function StudentCard() {
  return (
    <>
      <Card className="max-w-2xl mx-auto text-center p-6">
        
        {/*  CENTRAR LA IMAGEN */}
        <div className="flex justify-center mb-4">
          <img 
            src="/assets/miavatar.jpg" 
            className="w-20 h-20 rounded-full object-cover"
          />
        </div>

        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Salome Garcia Calle
        </h1>

        <p className="text-lg text-blue-600 font-semibold mb-4">
          Tengo 19 años de edad y estoy estudiando en el Servicio Nacional de Aprendizaje (SENA) 
          la tecnología de Análisis y Desarrollo de Software (ADSO) 💻.
        </p>

        <p className="text-gray-600 leading-relaxed">
          Este proyecto que voy a presentarles corresponde a nuestra competencia de React ⚛️.
        </p>

      </Card>

      <Button asChild size="lg" className="w-full mt-4">
        <a href="/proyecto">Ver Proyecto</a>
      </Button>
    </>
  )
}

