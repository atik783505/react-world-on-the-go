import React, { use } from 'react';
import Country from '../Country/Country';
import './countries.css'


const Countries = ({countrieData}) => {
    const countriyData = use (countrieData)
    const countries = countriyData.countries
    return (
        <div className='display'>
            {
                countries.map(country => <Country key={country.cca3.cca3} country={country}></Country>)
            }
        </div>
    );
};

export default Countries;