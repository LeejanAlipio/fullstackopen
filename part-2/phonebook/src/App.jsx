import { useState } from "react";

const personsList = [
  { name: "Arto Hellas", number: "040-123456", id: 1 },
  { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
  { name: "Dan Abramov", number: "12-43-234345", id: 3 },
  { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
];

const App = () => {
  const [persons, setPersons] = useState(personsList);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const addNewPerson = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedNumber = number.trim();

    if (!trimmedName) {
      alert("Name cannot be blank!");
      return;
    }

    if (!trimmedNumber) {
      alert("Phone number cannot be blank");
      return;
    }

    const nameAlreadyExist = persons.some(
      ({ name }) => name.toLowerCase() === trimmedName.toLowerCase(),
    );
    const numberAlreadyExist = persons.some(
      ({ number }) => number === trimmedNumber,
    );

    if (nameAlreadyExist) {
      alert(`${trimmedName} is already added to the phonebook`);
      return;
    }

    if (numberAlreadyExist) {
      alert(`${trimmedNumber} is already added to the phonebook`);
      return;
    }

    const nextId = Math.max(...persons.map(person => person.id), 0) + 1;

    setPersons([...persons, { name: trimmedName, number: trimmedNumber, id: nextId }]);
    setName("");
    setNumber("");
  };

  return (
    <>
      <h2>Phonebook</h2>
      <label>
        Search:{" "}
        <input type="search" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
      </label>

      <h2>Add a new person</h2>
      <form onSubmit={addNewPerson}>
        <label>
          Name{": "}
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <br />
        <label>
          Phone Number{": "}
          <input
            type="text"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
          />
        </label>
        <br />
        <button type="submit">Add</button>
      </form>

      <h2>Numbers</h2>
      <div>
        {filteredPersons.length > 0 ? (
          filteredPersons.map((person) => (
            <p key={person.id}>
              <strong>
                {person.name} : {person.number}
              </strong>
            </p>
          ))
        ) : (
          <p>No such person exist</p>
        )}
      </div>
      <hr />
      <p>
        Debug: {name} : {number}
      </p>
    </>
  );
};

export default App;
