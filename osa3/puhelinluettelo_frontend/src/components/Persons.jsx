const Persons = ({ persons, newFilter, handleDelete }) => {
  return (
    <>
      {persons.map((person) => {
        if (person.name.toLowerCase().includes(newFilter.toLowerCase())) {
          return (
            <p key={person.name}>
              {person.name} {person.number}{" "}
              <button onClick={() => handleDelete(person)}>delete</button>
            </p>
          );
        }
      })}
    </>
  );
};

export default Persons;
