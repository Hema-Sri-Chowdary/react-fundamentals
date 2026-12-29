
function StudentCard({ id, name, department }) {
  return (
    <div className="student-card">
      <h3>{name}</h3>
      <p>Department: {department}</p>
      <p>ID: {id}</p>
    </div>
  );
}

function StudentList() {
  const students = [
    {
      id: 101,
      name: "Abhi",
      department: "Computer Science"
    },
    {
      id: 102,
      name: "Priya ",
      department: "Electronics"
    },
    {
      id: 103,
      name: "Ram",
      department: "Mechanical"
    },
    {
      id: 104,
      name: "Sneha",
      department: "Information Technology"
    },
    {
      id: 105,
      name: "Usha",
      department: "Civil"
    }
  ];

  return (
    <div>
      <h2>Student List ({students.length})</h2>

      <div className="student-list">
        {students.length > 0 ? (
          students.map((student) => (
            <StudentCard
              key={student.id}
              id={student.id}
              name={student.name}
              department={student.department}
            />
          ))
        ) : (
          <p>No students found</p>
        )}
      </div>
    </div>
  );
}

export default StudentList;
