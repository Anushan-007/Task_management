import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";

const addStudent = (name: string) => {
  console.log(name);
};

const StudentsPage = () => {
  return (
    <>
      <StudentForm onAddStudent={addStudent} />
      <StudentList title="My Students" />
    </>
  );
};

export default StudentsPage;
