import React, { useState } from 'react';
import './Country.css'
const Country = ({country}) => {
    const [visited,setvisited] = useState(false)


    const handleButton = () => {
        setvisited(visited?false:true)
    }

    return (
        <div className={`card ${visited && 'not-visited'}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h4>Name: {country.name.common}</h4>
            <p>Population: {country.population?.population}</p>
            <p>continents: {country.continents.continents}</p>
            <p>language: {Object.values(country.languages.languages).join(", ")}</p>
            <p>area: {country.area.area} {country.area.area >= 300000 ? 'Big country':'small country'}</p>
            <button onClick={handleButton}>{visited?'visited':'not visited'}</button>

        </div>
    );
};

export default Country;