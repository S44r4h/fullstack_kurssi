import { useEffect, useState } from "react";
import axios from "axios";

const CountryList = ({ filtered_list, handleInfo }) => {
  if (filtered_list.length > 10) {
    return <p>Too many matches, specify another filter</p>;
  } else if (filtered_list.length === 1) {
    let languages = Object.values(filtered_list[0].languages); //makes array from langages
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

  /* get All countries */
  useEffect(() => {
    axios
      .get("https://studies.cs.helsinki.fi/restcountries/api/all")
      .then((response) => {
        setCountries(response.data);
      });
  }, []);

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
        />
      </div>
    </>
  );
};

export default App;
