import CityCard from "@/components/CityCard";
import GridContainer from "@/components/GridContainer";

const cities = [
  {
    name: "Medellín ",
    imageUrl: "https://media.tacdn.com/media/attractions-splice-spp-674x446/06/dd/d4/1b.jpg",
    href: "/proyecto/ciudades/medellin",
  },
  {
    name: "Bogotá",
    imageUrl: "https://cdn1.matadornetwork.com/blogs/2/2016/02/Bogota-Colombia-cityscape.jpeg", 
    href: "/proyecto/ciudades/bogota",
  },
  {
    name: "Cali",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQThHXsFi8UahFn-5I2bslf7QUgHJ9Uh1P3_EH3r8z7pLA2WqA0lWJ1tRrsY0Dm5jrtsFg&usqp=CAU",
    href: "/proyecto/ciudades/cali",
  },
  {
    name: "Cartagena",
    imageUrl: "https://www.shutterstock.com/image-photo/aereal-viwe-cathedral-against-bright-260nw-2634875207.jpg",
    href: "/proyecto/ciudades/cartagena",
  },
  {
    name: "Bucaramanga",
    imageUrl: "https://www.bucaramanga.gov.co/wp-content/uploads/2023/10/JMV0428-scaled.jpg",
    href: "/proyecto/ciudades/bucaramanga",
  },
  {
    name: "Pereira",
    imageUrl: "https://www.pereira.gov.co/info/pereira_se/media/pub/thumbs/thpub_700X400_6243.webp",
    href: "/proyecto/ciudades/pereira",
  },
];

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-12 px-4 m-5">
      <div className="max-w-6xl mx-auto m-5">

        <GridContainer>
          {cities.map((city) => (
            <CityCard
              key={city.name}
              name={city.name}
              imageUrl={city.imageUrl}
              href={city.href}
            />
          ))}
        </GridContainer>

      </div>
    </div>
  );
}
