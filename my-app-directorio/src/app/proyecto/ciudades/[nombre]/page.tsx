import { Card, CardDescription, CardHeader, CardTitle , } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Props {
  params: Promise<{ nombre: string }>;
}


export default async function DynamicCityPage({ params }: Props) {

  const { nombre } = await params;

  return (
    <main className="container mx-auto p-8 max-w-2xl">
      <Card className="hover:shadow-lg transition-shadow border-2 border-blue-500">
        <CardHeader>
          <CardTitle className="text-2xl">🎯 Ciudad Dinámica </CardTitle>
          <CardDescription>
            Esta es la ciudad dinamica 
          </CardDescription>
        </CardHeader>
        
          <div className="bg-blue-50 p-4 rounded-lg mb-6">
            <p className="text-lg">
              Nombre de la ciudad: <span className="font-bold text-blue-600 text-2xl">{nombre}</span>
            </p>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptas, excepturi!</p>
          </div>
          <p className="text-gray-600 mb-4">
             Esta el la ciudad: 
            
            <code className="bg-gray-100 px-2 py-1 rounded ml-1">{nombre}</code>
          </p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Incidunt deserunt quisquam aut, voluptatem quam sunt nobis corporis magni modi ab.
            </p>
            
      </Card>
    </main>
  );
}