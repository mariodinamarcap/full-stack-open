import { useState, useEffect } from 'react'
import servicesCountries from './services/countries'

const Country = ({ country }) => {
  return (
    <div>
      <h1>{country.name.common}</h1>
      <p>capital {country.capital[0]}</p>
      <p>area {country.area}</p>
      <h3>languages:</h3>
      <ul>
        {Object.values(country.languages).map(language => <li key={language}>{language}</li>)}
      </ul>
      <img src={country.flags.png} alt={country.flags.alt} width="150" />
    </div>
  )
}

const Countries = ({ countriesToShow, handleShow }) => {
  if (countriesToShow.length > 10) {
    return <p>Too many matches, specify another filter</p>
  }

  if (countriesToShow.length === 1) {
    return <Country country={countriesToShow[0]} />
  }

  return (
    <div>
      {countriesToShow.map(country =>
        <p key={country.name.common}>
          {country.name.common}
          <button onClick={() => handleShow(country.name.common)}>show</button>
        </p>
      )}
    </div>
  )
}

const App = () => {

  const [countries, setCountries] = useState([])
  const [search, setSearch] = useState('')


  useEffect(() => {
    servicesCountries
      .getAll()
      .then(initialCountries => {
        setCountries(initialCountries)
      })
  }, [])

  const handleSearchChange = (event) => {
    setSearch(event.target.value)
  }

  const handleShow = (name) => {
    setSearch(name)
  }


  const countriesToShow = countries.filter(country => country.name.common.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      find countries <input value={search} onChange={handleSearchChange} />
      <Countries countriesToShow={countriesToShow} handleShow={handleShow} />
    </div>
  )
}

export default App
