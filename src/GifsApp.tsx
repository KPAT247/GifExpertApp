import React, { useState } from 'react'

import { CustomHeader } from './shared/components/CustomHeader';
import { SearchBar } from './shared/components/SearchBar';
import { PreaviousSearches } from './gifs/components/PreaviousSearches';
import { GifsList } from './gifs/components/GifsList';
import { getGifsByQuery } from './gifs/actions/get-gifs-by-query.action';
import type { Gif } from './gifs/interfaces/gif.interfaces';


export const GifsApp = () => {

  const [previousTerms, setPreviousTerms] = useState<string[]>([])
  const [gifs, setGifs] = useState<Gif[]>([]);

  const handleTermClicked = (term: string) => {
    console.log({term});
  };

  const handleSearch = async ( query: string = '' ) => {
    query = query.trim().toLowerCase();

    if ( query.length === 0 ) return;

    if (previousTerms.includes(query) ) return;

    setPreviousTerms( [query, ...previousTerms].splice(0,8) )

    const gifs = await getGifsByQuery(query);

    setGifs(gifs);
  }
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
