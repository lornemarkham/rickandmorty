const BASE_URL = 'https://rickandmortyapi.com/api';

type ApiListResponse<T> = {
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
  results: T[];
};

export type Character = {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
};

export async function getCharacters(page = 1): Promise<ApiListResponse<Character>> {
  const response = await fetch(`${BASE_URL}/character/${page}`, {
    next: { revalidate: 60 },
  });

  if (!response.ok) {
    throw new Error(`Rick and Morty API request failed: ${response.status}`);
  }

  return response.json();
}
