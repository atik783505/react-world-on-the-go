import React from 'react';
import './Country.css'
const Country = ({country}) => {
    return (
        <div className='card'>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt} />
            <h4>Name: {country.name.common}</h4>
            <p>Population: {country.population?.population}</p>
            <p>continents: {country.continents.continents}</p>
            <p>language: {Object.values(country.languages.languages).join(", ")}</p>
            <p>area: {country.area.area} {country.area.area >= 300000 ? 'Big country':'small country'}</p>

        </div>
    );
};

export default Country;