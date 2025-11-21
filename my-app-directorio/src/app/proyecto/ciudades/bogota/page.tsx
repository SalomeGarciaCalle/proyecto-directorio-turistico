import { Button } from '@/components/ui/button';
import React from 'react'

export default function page() {
  return (
    <div className="min-h-screen  py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-gradient-to-br from-yellow-500 to-red-600 rounded-3xl shadow-2xl overflow-hidden">
<div className="p-8 bg-white">   <img
  src="https://a970f5fcdb.cbaul-cdnwnd.com/90a5d87146ebf3448d59cef757c2884b/200000036-eb561eb563/5d1f822016baa.jpeg?ph=a970f5fcdb"
className="w-[450px] h-[300px] object-cover rounded-lg mx-auto"
/>          
            <h1 className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-600 to-red-600 mb-4">
              Bogotá
            </h1>
            <div className="flex items-center gap-2 text-gray-700 mb-6">
              <span className="text-xl font-bold">Población: 7.87 millones de habitantes </span>
            </div>
            
            <p className="text-gray-800 leading-relaxed mb-8 text-lg font-medium">
              La capital de Colombia es el corazón político, económico y cultural del país. Con su mezcla 
              de arquitectura colonial y moderna, Bogotá ofrece museos de clase mundial y una vibrante vida nocturna.
            </p>

            <div className="space-y-4 mb-8">
              <div className="bg-gradient-to-r from-yellow-50 to-orange-50 p-6 rounded-xl border-l-4 border-yellow-500">
                <h3 className="text-2xl font-bold text-yellow-800 mb-3">🏛️ Museo del Oro</h3>
                <p className="text-gray-800 font-medium">
                  Alberga la colección de orfebrería prehispánica más grande del mundo, con más de 34,000 
                  piezas de oro y 25,000 objetos de cerámica, piedra y textiles.
                </p>
              </div>
              
              <div className="bg-gradient-to-r from-red-50 to-pink-50 p-6 rounded-xl border-l-4 border-red-500">
                <h3 className="text-2xl font-bold text-red-800 mb-3">⛰️ Monserrate</h3>
                <p className="text-gray-800 font-medium">
                  Cerro emblemático a 3,152 metros sobre el nivel del mar que ofrece vistas panorámicas 
                  espectaculares de la ciudad. Accesible por teleférico, funicular o a pie.
                </p>
              </div>
            </div>

         
          </div>
        </div>
      </div>
    </div>
  );
};
