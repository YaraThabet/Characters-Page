import React from 'react';
import { Link } from 'react-router-dom';

interface CharacterCardProps {
  id: number;
  name: string;
  image: string;
  species: string;
}

const CharacterCard: React.FC<CharacterCardProps> = ({ id, name, image, species }) => {
  return (
    <Link to={`/character/${id}`} className="border p-2 rounded flex items-center gap-4">
      <img src={image} alt={name} className="w-16 h-16 object-cover rounded-full" />
      <div>
        <h3 className="font-bold">{name}</h3>
        <p>{species}</p>
      </div>
    </Link>
  );
};

export default CharacterCard;
