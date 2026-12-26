import { useState } from "react";

const personsList = [
  { name: "Arto Hellas", number: "040-123456", id: 1 },
  { name: "Ada Lovelace", number: "39-44-5323523", id: 2 },
  { name: "Dan Abramov", number: "12-43-234345", id: 3 },
  { name: "Mary Poppendieck", number: "39-23-6423122", id: 4 },
];

const SearchList = ({ onChange, searchValue }) => {
  return (
    <label>
      Search: <input type="search" value={searchValue} onChange={onChange} />
    </label>
  );
};

const PersonForm = ({
  name,
  number,
  onNameChange,
  onNumberChange,
  onSubmit,
}) => {
  return (
    <form onSubmit={onSubmit}>
      <label>
        Name{": "}
        <input type="text" value={name} onChange={onNameChange} />
      </label>
      <br />
      <label>
        Phone Number{": "}
        <input type="text" value={number} onChange={onNumberChange} />
      </label>
      <br />
      <button type="submit">Add</button>
    </form>
  );
};

const PersonList = ({ persons }) => {
  return (
    <>
      {persons.length > 0 ? (
        persons.map((person) => <Person key={person.id} {...person} />)
      ) : (
        <p>No such person exists.</p>
      )}
    </>
  );
};

const Person = ({ name, number }) => {
  return (
    <p>
      <strong>
        {name} : {number}
      </strong>
    </p>
  );
};

const App = () => {
  const [persons, setPersons] = useState(personsList);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPersons = persons.filter((person) =>
    person.name.toLowerCase().includes(searchQuery.trim().toLowerCase()),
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

    const nextId = Math.max(...persons.map((person) => person.id), 0) + 1;

    setPersons([
      ...persons,
      { name: trimmedName, number: trimmedNumber, id: nextId },
    ]);
    setName("");
    setNumber("");
  };

  return (
    <>
      <h2>Phonebook</h2>
      <SearchList
        onChange={(e) => setSearchQuery(e.target.value)}
        searchValue={searchQuery}
      />

      <h2>Add a new person</h2>
      <PersonForm
        name={name}
        number={number}
        onNameChange={(e) => setName(e.target.value)}
        onNumberChange={(e) => setNumber(e.target.value)}
        onSubmit={addNewPerson}
      />

      <h2>Numbers</h2>
      <div>
        <PersonList persons={filteredPersons} />
      </div>
    </>
  );
};

export default App;
