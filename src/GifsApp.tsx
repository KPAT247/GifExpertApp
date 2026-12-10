import { GifsList } from './gifs/components/GifsList';
import { PreaviousSearches } from './gifs/components/PreaviousSearches';
import { useGifs } from './gifs/hooks/useGifs'
import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';


export const GifsApp = () => {

  const {gifs, previousTerms, handleTermClicked, handleSearch} = useGifs();
  
  
   return (
    <>
        {/*Header*/ }
        <CustomHeader title="Buscador de Gifs" descripcion="Descubre y comparte el Gif perfecto"/>
        

        {/*Search*/}
        <SearchBar 
        placeHolder="Busca lo que quieras" onQuery={handleSearch}/>

        {/*Busquedas previas*/ }
        <PreaviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>

        {/* Gifs */}
        <GifsList gifs={gifs}/>
    </>
  )
};

