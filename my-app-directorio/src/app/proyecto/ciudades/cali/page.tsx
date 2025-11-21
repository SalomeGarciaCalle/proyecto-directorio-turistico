import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import React from 'react';

export default function page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-purple-200 to-pink-200 py-12 px-4 m-5 flex flex-col items-center">

      <div className="max-w-4xl w-full mx-auto">
        <Card className="border-4 border-pink-400 p-8 flex flex-col items-center text-center">

          <div className="mt-6 flex flex-col items-center text-center">

            <h1 className="text-5xl font-extrabold text-pink-600 mb-2 italic">
              Cali
            </h1>

            <p className="text-2xl text-purple-600 font-bold mb-4">
              🎵 La Capital de la Salsa 🎵
            </p>

            <div className="flex items-center justify-center gap-2 text-gray-700 mb-6">
              <span className="text-lg font-semibold">
                Población: 2.2 millones de habitantes
              </span>
            </div>

            <p className="text-gray-700 leading-relaxed mb-8 text-lg max-w-2xl">
              Santiago de Cali es conocida mundialmente por su música y su gente alegre. Es el
              epicentro de la salsa en Colombia y sede de la Feria de Cali, uno de los eventos
              culturales más importantes del país.
            </p>

            <img
              src="https://lauraisabelmarulanda.weebly.com/uploads/3/7/3/1/37315971/5258232.png?475"
              className="w-[500px] h-[250px] object-cover rounded-lg mx-auto m-5"
            />

            <div className="bg-gradient-to-r from-pink-100 to-purple-100 p-6 rounded-xl mb-4 border-2 border-pink-300 max-w-2xl">
              <h3 className="text-xl font-bold text-pink-700 mb-3">💃 Juanchito</h3>
              <p className="text-gray-700">
                Zona emblemática para bailar salsa toda la noche. Considerada la meca de la salsa en
                Colombia, con decenas de discotecas a orillas del río Cauca.
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-pink-100 p-6 rounded-xl mb-8 border-2 border-purple-300 max-w-2xl">
              <h3 className="text-xl font-bold text-purple-700 mb-3">🌄 Cristo Rey</h3>
              <p className="text-gray-700">
                Monumento religioso ubicado en el cerro Los Cristales, con 26 metros de altura.
                Ofrece una vista panorámica de toda la ciudad y el valle del río Cauca.
              </p>
            </div>

          </div>
        </Card>
      </div>

      <Button asChild size="lg" className="w-full mt-6 max-w-4xl">
        <a href="/proyecto/ciudades">Volver a ciudades</a>
      </Button>

    </div>
  );
}
