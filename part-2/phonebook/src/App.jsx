import { useState } from "react";

const personsList = [
  {
    name: "Arto Hellas",
    phoneNumber: "09278611098",
  },
];

const App = () => {
  const [persons, setPersons] = useState(personsList);
  const [name, setNewName] = useState("Lee");
  const [phoneNumber, setPhoneNumber] = useState("");

  const addNewPerson = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const trimmedPhoneNumber = phoneNumber.trim();

    if (!trimmedName) {
      alert("Name cannot be blank!");
      return;
    }

    if (!trimmedPhoneNumber) {
      alert("Phone number cannot be blank");
      return;
    }

    const nameAlreadyExist = persons.some(
      ({ name }) => name.toLowerCase() === trimmedName.toLowerCase(),
    );
    const phoneNumberAlreadyExist = persons.some(
      ({ phoneNumber }) =>
        phoneNumber === trimmedPhoneNumber,
    );

    if (nameAlreadyExist) {
      alert(`${trimmedName} is already added to the phonebook`);
      return;
    }

    if (phoneNumberAlreadyExist) {
      alert(`${phoneNumber} is already added to the phonebook`);
      return;
    }

    setPersons([...persons, { name: trimmedName, phoneNumber: trimmedPhoneNumber }]);
    setNewName("");
    setPhoneNumber("");
  };

  return (
    <>
      <h2>Phonebook</h2>

      <form onSubmit={addNewPerson}>
        <label>
          Name{": "}
          <input
            type="text"
            value={name}
            onChange={(e) => setNewName(e.target.value)}
          />
        </label>
        <br />
        <label>
          Phone Number{": "}
          <input
            type="text"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
          />
        </label>
        <br />
        <button type="submit">Add new person</button>
      </form>

      <h2>Numbers</h2>
      <div>
        {persons.map((person) => (
          <p key={person.name}>
            <strong>
              {person.name} : {person.phoneNumber}
            </strong>
          </p>
        ))}
      </div>
      <hr />
      <p>
        Debug: {name} : {phoneNumber}
      </p>
    </>
  );
};

export default App;
