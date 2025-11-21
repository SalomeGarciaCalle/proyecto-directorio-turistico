import PageHeader from '@/components/PageHeader'
import { Card } from '@/components/ui/card';

import React from 'react'

export default function page() 
 {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h4 className='italic'> Directorio Turístico de Colombia Descubre las ciudades más hermosas del país</h4>
       
        
        <Card className="mb-8">
          <h3 className="text-3xl font-bold text-blue-500 m-4 text-center italic">Sobre este Proyecto</h3>
          <p className="text-black-600 leading-relaxed m-4 text-center italic ">
            Este es un directorio turístico interactivo que presenta las principales ciudades de Colombia. 
            Desarrollado con Next.js y react, y componentes modernos, ofrece información detallada 
            sobre destinos turísticos, población y atractivos principales de cada ciudad.
          </p>
          <p className="text-gray-600 leading-relaxed m-6 text-center italic">
            Explora nuestras ciudades y descubre todo lo que Colombia tiene para ofrecer a sus visitantes y claro contactanos para agendar tu viaje aca abajo 
            ⤵️.
          </p>
        </Card>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <PageHeader/>

        </div>
      </div>
    </div>
  );
};
