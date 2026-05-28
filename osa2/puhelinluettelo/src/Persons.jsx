const Persons = ({ persons, newFilter }) => {
  return (
    <>
      {persons.map((person) => {
        if (person.name.toLowerCase().includes(newFilter.toLowerCase())) {
          return (
            <p key={person.name}>
              {person.name} {person.number}
            </p>
          );
        }
      })}
    </>
  );
};

export default Persons;
