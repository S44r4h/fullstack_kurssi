import { useState, useEffect } from "react";

import Persons from "./Persons";

import PersonForm from "./PersonForm";

import Filter from "./Filter";

import personService from "./services/persons";
import axios from "axios";

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [newFilter, setFilter] = useState("");

  useEffect(() => {
    personService.getAll().then((initialNotes) => {
      setPersons(initialNotes);
    });
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();
    let person_existing = persons.find((person) => person.name === newName);
    /* checks if check_same_name obj(truthy) or undefined  */
    if (person_existing) {
      if (
        window.confirm(
          `${newName} is already added to phonebook, replace the old number with a new one?`,
        )
      ) {
        const changeNumber = { ...person_existing, number: newNumber };
        axios
          .put(
            `http://localhost:3001/persons/${person_existing.id}`,
            changeNumber,
          )
          .then((response) => {
            setPersons(
              persons.map((person) =>
                person.id !== person_existing.id ? person : response.data,
              ),
            );
          });
      }
    } else {
      const newPerson = { name: newName, number: newNumber };
      personService.create(newPerson).then((returnedNote) => {
        setPersons(persons.concat(returnedNote));
      });
    }
    setNewName("");
    setNewNumber("");
  };

  const handleNameChange = (event) => {
    setNewName(event.target.value);
  };

  const handleNumberChange = (event) => {
    setNewNumber(event.target.value);
  };

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const handleDelete = ({ id, name }) => {
    if (window.confirm(`delete ${name}?`)) {
      personService.delete_item(id).then((response) => {
        setPersons(persons.filter((n) => n.id !== id));
      });
      console.log(id, "poistettu");
    } else {
      console.log("ei poistettu mitään");
    }
  };

  return (
    <div>
      <h2>Phonebook</h2>
      <Filter newFilter={newFilter} handleFilterChange={handleFilterChange} />
      <h3>Add a new</h3>
      <PersonForm
        handleSubmit={handleSubmit}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />
      <h3>Numbers</h3>
      <Persons
        persons={persons}
        newFilter={newFilter}
        handleDelete={handleDelete}
      />
    </div>
  );
};

export default App;
