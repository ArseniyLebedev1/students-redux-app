import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export type Student = {
  id: string;
  name: string;
  lastname: string;
  age: number;
  specialization: string;
};

const initialState: Student[] = [
  {
    id: "1",
    name: "Artyom",
    lastname: "Gusev",
    age: 16,
    specialization: "frontend",
  },
  {
    id: "2",
    name: "Denis",
    lastname: "Lebedev",
    age: 17,
    specialization: "backend",
  },
];

const studentsSlice = createSlice({
  name: "students",
  initialState,
  reducers: {
    studentAdded(state, action: PayloadAction<Student>) {
      state.push(action.payload);
    },
  },
});

export const { studentAdded } = studentsSlice.actions;
export default studentsSlice.reducer;
