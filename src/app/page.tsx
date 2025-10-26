'use client';

import React, { useState, useEffect } from 'react';
import BotonIdioma from '@/components/BotonIdioma';
import { diccionario } from '@/data/palabras';

export default function HomePage() {
const [idiomaActual, setIdiomaActual] = useState<'es' | 'en'>('es');
const [listaMostrada, setListaMostrada] = useState<string[]>([]);

useEffect(() => {
const nuevaLista = diccionario.map(palabra => palabra[idiomaActual]);
setListaMostrada(nuevaLista);
}, [idiomaActual]);

const manejarCambioDeIdioma = (nuevoIdioma: 'es' | 'en') => {
setIdiomaActual(nuevoIdioma);
};

return (
<main className="flex min-h-screen flex-col items-center p-12 bg-slate-900 text-white">
<div className="w-full max-w-md">
<h1 className="text-4xl font-bold mb-8 text-center">
Traductor Dinámico
</h1>

<div className="flex justify-center gap-4 mb-8">
<BotonIdioma
texto="Cambiar a Español"
idioma="es"
cambiarIdioma={manejarCambioDeIdioma}
/>
<BotonIdioma
texto="Cambiar a Inglés"
idioma="en"
cambiarIdioma={manejarCambioDeIdioma}
/>
</div>

<div className="bg-slate-800 p-6 rounded-lg border border-slate-700">
<h2 className="text-2xl font-semibold mb-4 text-sky-400">
Palabras en {idiomaActual === 'es' ? 'Español' : 'Inglés'}:
</h2>
<ul className="list-disc list-inside space-y-2 text-slate-300">
{listaMostrada.map((palabra, index) => (
<li key={index}>{palabra}</li>
))}
</ul>
</div>
</div>
</main>
  );
}