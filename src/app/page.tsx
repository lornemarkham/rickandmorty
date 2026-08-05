import Image from 'next/image';
import { getCharacters } from '@/lib/rickAndMorty';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const data = await getCharacters(1);
  const characters = data.results.slice(0, 12);

  return (
    <main>
      <h1>Rick and Morty Character Explorer</h1>
      <p>Connected to https://rickandmortyapi.com/api/character</p>

      <section className="characters">
        {characters.map((character) => (
          <article key={character.id} className="card">
            <Image src={character.image} alt={character.name} width={400} height={400} />
            <div className="card-content">
              <h2>{character.name}</h2>
              <span className="badge">{character.status}</span>
              <p className="meta">{character.origin.name}</p>
              <p className="meta">{character.species}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
