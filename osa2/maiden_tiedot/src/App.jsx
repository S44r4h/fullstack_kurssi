import { useEffect, useState } from "react";
import axios from "axios";

const CountryList = ({ filtered_list }) => {
  if (filtered_list.length > 10) {
    return <p>Too many matches, specify another filter</p>;
  }

  return (
    <>
      <ul>
        {filtered_list.map((item) => {
          return <li key={item}>{item}</li>;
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
        setCountries(response.data.map((item) => item.name.common));
      });
  }, []);

  /* sitten filteröinti tähän vois tehdä oman arrayn */
  const handleCountryChange = (event) => {
    setCountryFilter(event.target.value);

    setCountries_Filtered(
      countries.filter((u) =>
        u.toLowerCase().includes(event.target.value.toLowerCase()),
      ),
    );
  };

  /* JÄIN tähän näytetään maan perustiedot, lippu sekä maassa puhutut kielet:
  ongelma_  et missä vaiheessa on sen yhden maan get pyynnön? tässä app sisällä? -> ongelma on et kun se listan length tulee viiveellä vai tossa countrylist komponentissa?  */

  /* IDEA: pitäskö se yksittäinen maa tehdä oma funktio getCountry App ja kutsua sitä CountrylList komponentissa :) */

  return (
    <>
      <div>
        find countries{" "}
        <input value={countryFilter} onChange={handleCountryChange} />
        <CountryList filtered_list={countries_filtered} />
      </div>
    </>
  );
};

export default App;
