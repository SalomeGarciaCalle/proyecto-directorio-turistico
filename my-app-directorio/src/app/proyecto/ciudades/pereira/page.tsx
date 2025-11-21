import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-300 via-emerald-200 to-teal-300 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Card className="bg-gradient-to-br from-white via-green-50 to-emerald-50">
          <div className="text-center mb-8">
            <h1 className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600 mb-3">
              Pereira
            </h1>
            <p className="text-2xl font-bold text-green-700">☕ La Perla del Eje Cafetero ☕</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="md:col-span-2">
              <div className="bg-white p-6 rounded-xl shadow-md mb-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-xl font-bold text-gray-800 m-5">Población: 495,000 habitantes</span>
                </div>
                
                <p className="text-gray-700 leading-relaxed text-lg m-5">
                  Capital del departamento de Risaralda, ubicada en el corazón del Eje Cafetero. 
                  Es puerta de entrada al Paisaje Cultural Cafetero, Patrimonio de la Humanidad, 
                  y destino ideal para el turismo ecológico y de aventura.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-6 rounded-xl text-white shadow-lg m-5">
                  <h3 className="text-xl font-bold mb-3">🌿 Parque Nacional Natural Los Nevados</h3>
                  <p className="text-green-50">
                    Área protegida de alta montaña con nevados, lagunas glaciares y páramos. 
                    Hogar de especies únicas como el cóndor de los Andes y el oso de anteojos.
                  </p>
                </div>
                
                <div className="bg-gradient-to-br from-teal-500 to-cyan-600 p-6 rounded-xl text-white shadow-lg m-5">
                  <h3 className="text-xl font-bold mb-3">🌋 Termales de Santa Rosa</h3>
                  <p className="text-teal-50">
                    Aguas termales naturales en medio de la montaña a 4,050 metros sobre el nivel del mar. 
                    Perfectas para relajarse después de caminatas por el parque.
                  </p> 
                </div>
              </div><Button asChild size="lg" className="w-full mt-4">
        <a href="/proyecto/ciudades">Volver a ciudades</a>
      </Button>
            </div>
  <img
  src="https://cloudfront-us-east-1.images.arcpublishing.com/infobae/6YL36DVT3VGRFO5HJLVAPDZVQ4.jpg"
className="w-[350px] h-[500px] object-cover rounded-lg mx-auto"
/>   
            <div>    
            </div>
          </div>

          <div className="text-center">
          
         
          </div>
        </Card>
      </div>
    </div>
  );
};