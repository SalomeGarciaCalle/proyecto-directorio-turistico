import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-gradient-to-tr from-orange-100 via-yellow-50 to-red-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-white to-orange-50 rounded-2xl shadow-xl p-10">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h1 className="text-6xl font-black text-orange-600 mb-4">Bucaramanga</h1>
              <p className="text-2xl text-red-500 font-bold mb-4">Ciudad Bonita de Colombia</p>
              <div className="bg-orange-100 inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6">
                <span className="font-bold text-orange-700">Población: 613,000 habitantes</span>
              </div>
              
              <p className="text-gray-800 leading-relaxed text-lg mb-6">
                Capital del departamento de Santander, es reconocida por sus parques bien cuidados, 
                su clima agradable y por ser un importante centro comercial e industrial del nororiente colombiano.
              </p>
  <img
  src="https://www.shutterstock.com/image-photo/bucaramanga-santander-parque-garcia-rovira-600w-2517382429.jpg"
className="w-[350px] h-[150px] object-cover rounded-lg mx-auto"
/>   
            </div>

            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-orange-50 to-yellow-50 border-2 border-orange-200 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="bg-orange-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    1
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-orange-800 mb-2">Parque Nacional del Chicamocha</h3>
                    <p className="text-gray-700">
                      Parque temático ubicado sobre el impresionante Cañón del Chicamocha. Cuenta con 
                      teleférico de 6.3 km, considerado uno de los más largos del mundo, y ofrece vistas 
                      espectaculares del segundo cañón más grande de América.
                    </p>
                  </div>
                </div>
              </Card>
              
              <Card className="bg-gradient-to-br from-red-50 to-orange-50 border-2 border-red-200 shadow-lg">
                <div className="flex items-start gap-3">
                  <div className="bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold">
                    2
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-red-800 mb-2">Parque del Agua</h3>
                    <p className="text-gray-700">
                      Complejo recreativo y acuático ideal para toda la familia, con toboganes, piscinas 
                      de olas y zonas verdes. Es uno de los parques acuáticos más grandes y modernos de Colombia.
                    </p>
                  </div>
                </div>
              </Card>

              <div className="flex gap-3">
       <Button  className="w-full mt-4">
        <a href="/proyecto/ciudades">Volver a ciudades</a>
      </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};