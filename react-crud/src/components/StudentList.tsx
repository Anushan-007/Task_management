interface Props {
  title: string;
}

const StudentList = ({ title }: Props) => {
  return <h3>{title}</h3>;
};

export default StudentList;
