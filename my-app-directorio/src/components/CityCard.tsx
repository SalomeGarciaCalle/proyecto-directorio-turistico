import React from "react";

export default function CityCard({
  name,
  imageUrl,
  href,
}: {
  name: string;
  imageUrl: string;
  href: string;
}) {
  return (
    <div className="p-0 shadow rounded-lg overflow-hidden">
      <a href={href}>
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-40 object-cover"
        />
        <h2 className="text-center font-semibold bg-white py-2">
          {name}
        </h2>
      </a>
    </div>
  );
}


