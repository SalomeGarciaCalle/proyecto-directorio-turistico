import { Button } from '@/components/ui/button';
import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-400 via-cyan-300 to-blue-500 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="lg:w-1/2">
              <img
  src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Montaje_Cartagena%2C_Colombia.jpg/960px-Montaje_Cartagena%2C_Colombia.jpg"
className="w-[350px] h-[550px] object-cover rounded-lg mx-auto"
/>
            </div>
          
            <div className="lg:w-1/2">
              <h1 className="text-5xl font-bold text-blue-700 mb-3">Cartagena</h1>
              <p className="text-xl text-cyan-600 font-semibold mb-4">La Heroica</p>
              <div className="flex items-center gap-2 text-gray-600 mb-6">
                <span className="font-semibold">Población: 1.07 millones de habitantes</span>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Ciudad amurallada Patrimonio de la Humanidad, con arquitectura colonial española perfectamente 
                conservada, playas del Caribe y una gastronomía excepcional que mezcla influencias africanas, indígenas y españolas.
              </p>

              <div className="space-y-4">
                <div className="bg-blue-50 p-5 rounded-lg border-l-4 border-blue-500">
                  <h4 className="font-bold text-blue-800 mb-2">🏰 Ciudad Amurallada</h4>
                  <p className="text-gray-700 text-sm">
                    Centro histórico con calles empedradas, balcones coloniales y plazas llenas de vida. 
                    Sus murallas fueron construidas para proteger la ciudad de ataques piratas.
                  </p>
                </div>
                
                <div className="bg-cyan-50 p-5 rounded-lg border-l-4 border-cyan-500">
                  <h4 className="font-bold text-cyan-800 mb-2">🏝️ Islas del Rosario</h4>
                  <p className="text-gray-700 text-sm">
                    Archipiélago coralino a 45 minutos en lancha, con aguas cristalinas perfectas 
                    para snorkel y buceo. Parte del Parque Nacional Natural Corales del Rosario y San Bernardo.
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <Button asChild size="lg" className="w-full mt-4">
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
