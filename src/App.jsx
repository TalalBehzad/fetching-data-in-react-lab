// src/App.jsx
import React from 'react';
import StarshipList from './components/StarshipList/StarshipList';
import StarshipSearch from './components/StarshipSearch/StarshipSearch';
import * as GetShip from "./services/starshipService";
import { useState } from 'react';
import { useEffect } from 'react';


const App = () => {
const [starshipsData, setstarshipsData] = useState([])
const [displayedStarships, setdisplayedStarships] = useState([])

useEffect(() => { 
  const fetchStarship = async () => {
    const data = await GetShip.index()
    setstarshipsData(data)
    setdisplayedStarships(data)
  };
  fetchStarship();
}, [])

const StarshipsSearch = (query) => {
  const searchFilter = starshipsData.filter((starship) => 
  starship.name.toLowerCase().includes(query.toLowerCase())
  )
  setdisplayedStarships(searchFilter)
};

const ResetStarShip = () => {
  setdisplayedStarships(starshipsData);
};


  return (
      <div>
    <h1>Star Wars Ships!</h1>
    <StarshipSearch
      handleSearch={StarshipsSearch}
      ResetStarShip={ResetStarShip}
    />
    <section>
      <StarshipList starships={displayedStarships} />
    </section>
    </div>
  );
}

export default App
