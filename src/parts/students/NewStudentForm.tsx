import { useState, type ChangeEvent } from "react";
import { useAppDispatch } from "../../app/hooks";

import { nanoid } from "@reduxjs/toolkit";
import { studentAdded } from "./studentsSlice";

export const NewStudentForm = () => {
  const [name, setName] = useState<string>("");
  const [lastname, setLastname] = useState<string>("");
  const [age, setAge] = useState<number | null>(null);
  const [specialization, setSpecialization] = useState<string>("");

  const dispatch = useAppDispatch();

  type InputChangeEvent = ChangeEvent<HTMLInputElement>;

  const onNameChanged = (e: InputChangeEvent) => {
    setName(e.target.value);
  };

  const onLastnameChanged = (e: InputChangeEvent) => {
    setLastname(e.target.value);
  };

  const onAgeChanged = (e: InputChangeEvent) => {
    const value = e.target.value;
    setAge(value === "" ? null : Number(value));
  };

  const onSpecializationChanged = (e: InputChangeEvent) => {
    setSpecialization(e.target.value);
  };

  const onSaveStudentClick = () => {
    if (name && lastname && age && specialization) {
      dispatch(
        studentAdded({
          id: nanoid(),
          name,
          lastname,
          age,
          specialization,
        }),
      );

      setName("");
      setLastname("");
      setAge(0);
      setSpecialization("");
    }
  };

  return (
    <div>
      <h2>Add a New Student</h2>
      <form>
        <p>
          <label htmlFor="studentName">Name:</label>
          <input
            id="studentName"
            name="studentName"
            value={name}
            onChange={onNameChanged}
          />
        </p>
        <p>
          <label htmlFor="studentLastname">Lastname:</label>
          <input
            id="studentLastname"
            name="studentLastname"
            value={lastname}
            onChange={onLastnameChanged}
          />
        </p>
        <p>
          <label htmlFor="studentAge">Age:</label>
          <input
            id="studentAge"
            name="studentAge"
            type="number"
            value={age ?? ""}
            onChange={onAgeChanged}
          />
        </p>
        <p>
          <label htmlFor="studentSpecialization">Specialization:</label>
          <input
            id="studentSpecialization"
            name="studentSpecialization"
            type="text"
            value={specialization}
            onChange={onSpecializationChanged}
          />
        </p>
        <button type="button" onClick={onSaveStudentClick}>
          save
        </button>
      </form>
    </div>
  );
};
