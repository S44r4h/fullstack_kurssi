import { useState, useEffect } from "react";

import Persons from "./components/Persons";

import PersonForm from "./components/PersonForm";

import Filter from "./components/Filter";

import personService from "./services/persons_service";

import Notification from "./components/Notification";

const App = () => {
  const [persons, setPersons] = useState([]);

  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [newFilter, setFilter] = useState("");
  const [notificationMessage, setNotificationMessage] = useState(null);
  const [style, setStyle] = useState({ color: "" });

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
        personService
          .change_item(person_existing.id, changeNumber)
          .then((returnedNote) => {
            setPersons(
              persons.map((person) =>
                person.id !== person_existing.id ? person : returnedNote,
              ),
            );
            setNotificationMessage(
              `changed ${returnedNote.name} number to ${returnedNote.number}`,
            );
            setTimeout(() => {
              setNotificationMessage(null);
            }, 2000);
          });
      }
    } else {
      const newPerson = { name: newName, number: newNumber };
      personService
        .create(newPerson)
        .then((returnedNote) => {
          setPersons(persons.concat(returnedNote));
          setNotificationMessage(`Added ${returnedNote.name}`);
          setTimeout(() => {
            setNotificationMessage(null);
          }, 2000);
        })
        .catch((error) => {
          setStyle({ color: "red" });
          setNotificationMessage(`${error.response.data.error}`);
          setTimeout(() => {
            setNotificationMessage(null);
            setStyle({ color: "" });
          }, 2000);
          console.log(error.response.data);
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
      personService
        .delete_item(id)
        .then((response) => {
          setPersons(persons.filter((n) => n.id !== id));
          setNotificationMessage(`deleted ${name}`);
          setTimeout(() => {
            setNotificationMessage(null);
          }, 2000);
        })
        .catch((error) => {
          setStyle({ color: "red" });
          setNotificationMessage(
            `information of ${name} has already been removed from server`,
          );
          setTimeout(() => {
            setNotificationMessage(null);
            setStyle({ color: "" });
          }, 2000);
        });
    }
  };

  return (
    <div>
      <h2>Phonebook VER 2</h2>
      <Notification style={style} message={notificationMessage} />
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
