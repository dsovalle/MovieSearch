export const findMovie = async (nameMovie) => {
  // Import the key of omdb
  const API_KEY = import.meta.env.VITE_OMDB_KEY;

  const response = await fetch(
    `https://www.omdbapi.com/?t=${nameMovie}&apikey=${API_KEY}`,
  );

  if (!response.ok)
    throw new Error(`Error ${response.status}: recurso no encontrado`);

  const data = await response.json();

  if (data.Response === "False") throw new Error("Movie not Found");

  return data;
};
