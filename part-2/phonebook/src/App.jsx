import { useState } from "react";

const personsList = [
  {
    name: "Arto Hellas",
  },
];

const App = () => {
  const [persons, setPersons] = useState(personsList);
  const [newPerson, setNewPerson] = useState("Lee");
  console.log(newPerson);

  const addNewPerson = (e) => {
    e.preventDefault();

    const trimmedName = newPerson.trim();
    if (!trimmedName) {
      alert("Name cannot be blank!");
      return;
    }

    const alreadyExist = persons.some(
      ({ name }) => name.toLowerCase() === trimmedName.toLowerCase(),
    );
    if (alreadyExist) {
      alert(`${newPerson} is already added to the phonebook`);
      return;
    }

    setPersons([...persons, { name: newPerson }]);
    setNewPerson("");
  };

  return (
    <>
      <h2>Phonebook</h2>

      <form onSubmit={addNewPerson}>
        <label htmlFor="">
          Name{" "}
          <input
            type="text"
            value={newPerson}
            onChange={(e) => setNewPerson(e.target.value)}
          />
        </label>
        <button type="submit">Add new person</button>
      </form>

      <h2>Numbers</h2>
      <div>
        {persons.map((person) => (
          <p key={person.name}>
            <strong>{person.name}</strong>
          </p>
        ))}
      </div>
      <hr />
      <p>Debug: {newPerson}</p>
    </>
  );
};

export default App;
