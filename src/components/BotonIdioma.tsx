'use client';

interface BotonProps {
texto: string;
idioma: 'es' | 'en';
cambiarIdioma: (nuevoIdioma: 'es' | 'en') => void;
}

export default function BotonIdioma({ texto, idioma, cambiarIdioma }: BotonProps) {
return (
<button
onClick={() => cambiarIdioma(idioma)}
className="px-4 py-2 bg-sky-600 text-white font-semibold rounded-md hover:bg-sky-700 transition-colors"
>
{texto}
</button>
);
}