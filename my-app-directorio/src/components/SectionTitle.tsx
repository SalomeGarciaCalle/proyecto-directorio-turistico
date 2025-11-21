import React from "react";
import { Input } from "./ui/input";
import { Label } from "@radix-ui/react-label";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";

export default function SectionTitle() {
  return (
    <div className="border-4 border-black rounded-xl m-4 md:m-24 p-4 md:p-24">
      <h2 className="text-xl text-blue-700 mb-6">
        Llenar el formulario si deseas ser contactado
      </h2>

      <div className="grid w-full max-w-sm items-center gap-3 mb-4">
        <Label htmlFor="name">Nombre</Label>
        <Input type="text" id="name" placeholder="Nombre" />
      </div>

      <div className="grid w-full max-w-sm items-center gap-3 mb-4">
        <Label htmlFor="email">Email</Label>
        <Input type="email" id="email" placeholder="Email" />
      </div>

      <div className="grid w-full max-w-sm items-center gap-3 mb-6">
        <Label htmlFor="message">Tu mensaje</Label>
        <Textarea id="message" placeholder="Aca puedes escribir tu mensaje." />
      </div>

      <Button
        type="submit"
        className="w-full transition-all duration-200 hover:bg-black hover:scale-105 active:scale-95"
      >
        Enviar formulario
      </Button>
         <Button  className="w-full mt-6 max-w-4xl">
        <a href="/proyecto/"> Volver a proyecto</a>
      </Button>
    </div>
  );
}
