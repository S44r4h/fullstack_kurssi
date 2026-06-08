import { useEffect, useState } from "react";
import axios from "axios";

const CountryList = ({ filtered_list }) => {
  console.log(filtered_list);

  /* if (countries.length > 10) {
    return null;
  } */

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

/* vois tehdä niin et countries on vaa lista ja jos on vaa yksi nii tekee uuden kutsun sillä maalla */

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
        u.toLowerCase().includes(event.target.value.toLocaleLowerCase()),
      ),
    );
  };

  return (
    <>
      <div>
        find countries{" "}
        <input value={countryFilter} onChange={handleCountryChange} />
        {/* */}
        <CountryList countries={countries} filtered_list={countries_filtered} />
      </div>
    </>
  );
};

export default App;
