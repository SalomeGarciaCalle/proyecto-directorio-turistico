import ImageWrapper from '@/components/ImageWrapper';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import React from 'react'

export default function page(){
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-100 via-blue-50 to-green-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          
          <div className="p-8">
            <h1 className="text-5xl font-black text-green-700 mb-4 text-lg-center">Medellín</h1>
              <div className="flex justify-center mb-4">
      <img
  src="https://i.pinimg.com/736x/ee/7f/de/ee7fdeb321ac4f7fab28ce128634557f.jpg"
className="w-[350px] h-[350px] object-cover rounded-lg mx-auto"
/>

        </div>

            <div className="flex items-center gap-2 text-gray-600 mb-6">
              <span className="text-lg font-semibold">Población: 2.63 millones de habitantes</span>
            </div>
            
            <p className="text-gray-700 leading-relaxed mb-8 text-lg">
              Conocida como la Ciudad de la Eterna Primavera, Medellín es un centro de innovación y cultura. 
              Su clima templado, su gente cálida y su transformación urbana la convierten en un destino imperdible. Medellin tiene muchos centros turisticos entre ellos se destacan dos 
            </p>

            <div className="grid md:grid-cols-2 gap-6 mb-8">
              <Card className="bg-green-50 border-2 border-green-200">
                <h3 className="text-xl font-bold text-green-800 mb-3 flex items-center gap-2">
                 Comuna 13 </h3>
                <p className="text-gray-700">
                 Un lugar de transformación social que destaca por su vibrante arte callejero, grafitis y murales.
Hay tours guiados disponibles para conocer su historia. 
                </p>
              </Card>
              
              <Card className="bg-blue-50 border-2 border-blue-200">
                <h3 className="text-xl font-bold text-blue-800 mb-3 flex items-center gap-2">
                Parque Arví
                </h3>
                <p className="text-gray-700">
                  Reserva natural de 16,000 hectáreas accesible por el Metrocable, perfecta para caminatas 
                  ecológicas y conexión con la naturaleza.
                </p>
              </Card>
            </div>

          
          </div>
        </div>
      </div>
      <Button asChild size="lg" className="w-full mt-4">
              <a href="/proyecto/ciudades">Volver a ciudades</a>
            </Button>
    </div>
  );
};

