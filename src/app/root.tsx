import { NewStudentForm } from "../parts/students/NewStudentForm";
import { StudentsList } from "../parts/students/StudentsList";

function Root() {
  return (
    <div id="main">
      <div id="menu">
        <nav>
          <a>Stutents</a>
        </nav>
      </div>
      <div id="main_page">
        <h2>Students App</h2>
        <hr></hr>
        <NewStudentForm />
        <StudentsList />
      </div>
    </div>
  );
}

export default Root;
