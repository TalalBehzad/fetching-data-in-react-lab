import React from "react";
import { useState } from "react";

const StarshipSearch = ({handleSearch, ResetStarShip}) => {
const [SearchTerm, setSearchTerm ] = useState('')
const [prevSearchTerm, setprevSearchTerm] = useState('');

const handleSubmit = async (event) => {
    event.preventDefault()
    handleSearch(SearchTerm)
    setprevSearchTerm(SearchTerm)
    setSearchTerm('')
};


return (
     <>
    <h1>StarShip Search</h1>
    <form onSubmit={handleSubmit}>
      <h2>Search</h2>
      <label htmlFor="ship">Ships</label>
      <input type="text" name="ship" id="ship" value={SearchTerm} onChange={(event) => setSearchTerm(event.target.value)} />
      <button type='submit'>SUBMIT</button>
    </form>
   <h2>Starships</h2>
      <p>
        {prevSearchTerm ? `Previous search of user: "${prevSearchTerm}"` : "Search the starships from the list below"}
      </p>

      {prevSearchTerm && (<button onClick={() => {ResetStarShip();setprevSearchTerm("");}}> Show all available starships</button>)}
    </>
  );
} 
export default StarshipSearch;
