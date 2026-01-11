interface Props {
  onAddStudent: (name: string) => void;
}

const StudentForm = ({ onAddStudent }: Props) => {
  return (
    <button onClick={() => onAddStudent("Anushan")}>
      Add Student
    </button>
  );
};

export default StudentForm;
