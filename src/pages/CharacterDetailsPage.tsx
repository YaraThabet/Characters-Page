import { useParams } from "react-router-dom";
import useCharacters from "../hook/useCharacters";

const CharacterDetailsPage = () => {
  const { id } = useParams<{ id: string }>(); 
  const { data, isLoading, isError } = useCharacters();

  if (isLoading) return <p>Loading character...</p>;
  if (isError) return <p>Something went wrong!</p>;

  const character = data?.results.find((char: any) => char.id === Number(id));

  if (!character) return <p>Character not found</p>;

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-[#43766C] mb-6">{character.name}</h1>
      <img src={character.image} alt={character.name} className="w-full h-96 object-cover rounded-lg mb-6" />
      <p><span className="font-semibold">Status:</span> {character.status}</p>
      <p><span className="font-semibold">Species:</span> {character.species}</p>
      <p><span className="font-semibold">Gender:</span> {character.gender}</p>
    </div>
  );
};

export default CharacterDetailsPage;
