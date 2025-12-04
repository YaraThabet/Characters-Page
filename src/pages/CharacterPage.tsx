import React, { useState } from "react";
import CharacterCard from "../components/CharactersCard";
import useCharacters from "../hook/useCharacters";

const CharactersPage: React.FC = () => {
  const [search, setSearch] = useState("");
  const { data, isLoading, error } = useCharacters();

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading characters</p>;

  const filteredCharacters = data?.results.filter((char: any) =>
    char.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded w-full mb-6"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredCharacters && filteredCharacters.length > 0 ? (
          filteredCharacters.map((char: any) => (
            <CharacterCard
              key={char.id}
              id={char.id}
              name={char.name}
              image={char.image}
              species={char.species}
            />
          ))
        ) : (
          <p>No characters found</p>
        )}
      </div>
    </div>
  );
};

export default CharactersPage;
