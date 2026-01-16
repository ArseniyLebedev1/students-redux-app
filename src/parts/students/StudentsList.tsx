import { useAppSelector } from "../../app/hooks";

export const StudentsList = () => {
  const students = useAppSelector((state) => state.students);

  const dispStudents = students.map((student) => (
    <div key={student.id}>
      <h3>{student.name}</h3>
      <h3>{student.lastname}</h3>
      <h3>Age: {student.age}</h3>
      <h3>Specialization: {student.specialization}</h3>
    </div>
  ));

  return (
    <div>
      <h4>Students</h4>
      {dispStudents}
    </div>
  );
};
