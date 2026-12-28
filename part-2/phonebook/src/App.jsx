import { useEffect, useState } from "react";
import axios from "axios";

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
  const [persons, setPersons] = useState([]);
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    axios
      .get("http://localhost:3001/persons")
      .then((response) => {
        setPersons(response.data);
        setError(false);
      })
      .catch((error) => {
        console.error(error);
        setError(true);
      })
      .finally(() => setIsLoading(false));
  }, []);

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

    axios
      .post("http://localhost:3001/persons", {
        name: trimmedName,
        number: trimmedNumber,
      })
      .then((response) => {
        console.log(response);
        setPersons(persons.concat(response.data));
        setName('');
        setNumber('');
      });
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
        {error ? (
          <p>There's an error getting the data</p>
        ) : isLoading ? (
          <p>Loading...</p>
        ) : (
          <PersonList persons={filteredPersons} />
        )}
      </div>
    </>
  );
};

export default App;
