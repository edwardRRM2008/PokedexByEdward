import './index.css';
import { useState, useEffect } from 'react';

interface Pokemon {
    name: string;
    height: number;
    weight: number;
    sprites: { front_default: string | null };
}

const BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export const App = () => {
    
  const [pokemonData, setPokemonData] = useState<Pokemon | null>(null);

  const fetchPokemons = async (id: number) => {
      try {
        const response = await fetch(`${BASE_URL}${id}`);

        if (!response.ok) {
            throw new Error(`http ${response.status}`);
        }

        console.log(response.ok);
        

        const data: Pokemon = await response.json();
        setPokemonData(data) 
    } catch (error) {
        console.error(`HAY UN ERROR !!!`);
    }
  }

  return (
    <>
        <h1 className="text-3xl font-bold text-blue-500">Hola Tailwind</h1>
        <div className='bg-'></div>
    </>
  )
}
