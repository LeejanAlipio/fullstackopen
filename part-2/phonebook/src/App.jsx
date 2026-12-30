import { useEffect, useState } from "react";
import personService from "./services/persons";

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

const PersonList = ({ persons, onDeletePerson }) => {
  return (
    <>
      {persons.length > 0 ? (
        persons.map((person) => (
          <Person
            key={person.id}
            name={person.name}
            number={person.number}
            id={person.id}
            onDeletePerson={onDeletePerson}
          />
        ))
      ) : (
        <p>No such person exists.</p>
      )}
    </>
  );
};

const Person = ({ name, number, id, onDeletePerson }) => {
  return (
    <p>
      <strong>
        {name} : {number}
      </strong>{" "}
      <button onClick={() => onDeletePerson(id)}>Delete</button>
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
    personService
      .getAllPerson()
      .then((response) => {
        setPersons(response);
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
      if (
        confirm(
          `${trimmedName} is already added to the phonebook. Do you want to replace the old number?`,
        )
      ) {
        const newPersonInfo = persons.find(
          (person) => person.name.toLowerCase() === trimmedName.toLowerCase(),
        );

        personService
          .updatePersonInfo(newPersonInfo.id, {
            ...newPersonInfo,
            number: trimmedNumber,
          })
          .then((response) => {
            console.log("Updated", response);
            setPersons(
              persons.map((person) =>
                person.id === response.id ? response : person,
              ),
            );
            setName("");
            setNumber("");
          })
          .catch((error) => {
            console.log(error);
            setPersons(
              persons.filter((person) => person.id !== newPersonInfo.id),
            );
          });
      }
      return;
    }

    if (numberAlreadyExist) {
      alert(`${trimmedNumber} is already added to the phonebook`);
      return;
    }

    personService
      .addPerson({
        name: trimmedName,
        number: trimmedNumber,
      })
      .then((response) => {
        console.log("Added", response);
        setPersons(persons.concat(response));
        setName("");
        setNumber("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const deletePerson = (id) => {
    const person = persons.find((person) => person.id === id);

    if (confirm(`Do you want to delete ${person.name}?`)) {
      personService
        .deletePerson(id)
        .then((response) => {
          console.log("Deleted", response);
          setPersons(persons.filter((person) => person.id !== id));
        })
        .catch((error) => {
          console.log(error);
          setPersons(persons.filter((person) => person.id !== id));
        });
    }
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
          <PersonList persons={filteredPersons} onDeletePerson={deletePerson} />
        )}
      </div>
    </>
  );
};

export default App;
