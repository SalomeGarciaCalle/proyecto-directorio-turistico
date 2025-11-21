import React from 'react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from './ui/button';



export default function PageHeader() {
  return (
    // estilos y forma
    <div className="text-center m-8 gap-5 italic "> Elige la opcion que mas deses
      <h1 className="text-4xl md:text-5xl font-bold text-blue-500 mb-3 ">{}</h1>
      {<p className="text-xxl text-blue-500 gap-3">{}</p>}
        <Button asChild size="lg" className="w-full bg-black m-5 italic">
          <a href="/contacto">Contacto</a>
        </Button>
        <Button asChild size="lg" className="w-full bg-black m-5 italic">
          <a href="proyecto/ciudades">Explora nuestras ciudades</a>
        </Button>
    </div>
  )
}

