import axios from "axios";
const BASE_URL = "http://localhost:3001/persons";

const getAllPerson = () => {
  return getData(axios.get(BASE_URL));
};

const addPerson = (personObj) => {
  return getData(axios.post(BASE_URL, personObj));
};

const deletePerson = (id) => {
  return getData(axios.delete(`${BASE_URL}/${id}`));
};

const updatePersonInfo = (id, newInfoObj) => {
  return getData(axios.put(`${BASE_URL}/${id}`, newInfoObj));
}

const getData = (request) => {
  return request.then((response) => response.data);
};

export default { getAllPerson, deletePerson, addPerson, updatePersonInfo };
