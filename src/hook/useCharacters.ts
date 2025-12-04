import axios from 'axios' 
import { useQuery, type UseQueryResult } from "@tanstack/react-query"
import type { CharacterType} from "../types/CharacterType";

const fetchCharacters = async(): Promise <CharacterType> =>{
    const result = await axios.get<CharacterType>("https://rickandmortyapi.com/api/character")
    return result.data
}
const useCharacters = ():UseQueryResult<CharacterType, Error> => {
   return useQuery({queryKey:['characters'] ,queryFn:fetchCharacters})
 
}

export default useCharacters
