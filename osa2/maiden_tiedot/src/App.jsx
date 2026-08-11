import { use, useEffect, useState } from "react";
import axios from "axios";

const CountryList = ({
  filtered_list,
  handleInfo,
  setCurrent_Country,
  weather,
}) => {
  if (filtered_list.length > 10) {
    return <p>Too many matches, specify another filter</p>;
  } else if (filtered_list.length === 1) {
    let languages = Object.values(filtered_list[0].languages); //makes array from langages

    setCurrent_Country(filtered_list[0].capital);
    /* useffect? tämä pyyntö kerran? */

    return (
      <>
        <h1>{filtered_list[0].name.common}</h1>
        <p>Capital {filtered_list[0].capital}</p>
        <p>Area {filtered_list[0].area}</p>
        <h2>Languages</h2>
        <ul>
          {languages.map((item) => {
            return <li key={item}>{item}</li>;
          })}
        </ul>
        <img src={filtered_list[0].flags.png}></img>
        <h2>Weather in {filtered_list[0].capital}</h2>
        <p>temperature is {weather.main.temp}</p>
        <img
          src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
        ></img>
        <p>Wind {weather.wind.speed} m/s</p>
      </>
    );
  }

  return (
    <>
      <ul>
        {filtered_list.map((item) => {
          return (
            <li key={item}>
              {item.name.common}{" "}
              <button onClick={() => handleInfo(item)}>show</button>
            </li>
          );
        })}
      </ul>
    </>
  );
};

const App = () => {
  const [countryFilter, setCountryFilter] = useState("");
  const [countries, setCountries] = useState([]);
  const [countries_filtered, setCountries_Filtered] = useState([]);
  const [current_country, setCurrent_Country] =
    useState("helsinki"); /* tassa pakko olla joku */
  const api_key = import.meta.env.VITE_SOME_KEY;
  const [weather, setWeather] = useState(); /* vai array? */

  /* get All countries */
  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        setCountries(response.data);
      });
  }, []);

  useEffect(() => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${current_country}&units=metric&appid=${api_key}`,
      )
      .then((response) => {
        setWeather(response.data);
      });
  }, [current_country, api_key]);

  /* sitten filteröinti tähän vois tehdä oman arrayn */
  const handleCountryChange = (event) => {
    setCountryFilter(event.target.value);

    setCountries_Filtered(
      countries.filter((u) =>
        u.name.common.toLowerCase().includes(event.target.value.toLowerCase()),
      ),
    );
  };

  /* handle info button */

  const handleInfo = (country) => {
    setCountries_Filtered([country]);
  };

  return (
    <>
      <div>
        find countries{" "}
        <input value={countryFilter} onChange={handleCountryChange} />
        <CountryList
          filtered_list={countries_filtered}
          handleInfo={handleInfo}
          setCurrent_Country={setCurrent_Country}
          weather={weather}
        />
      </div>
    </>
  );
};

export default App;
