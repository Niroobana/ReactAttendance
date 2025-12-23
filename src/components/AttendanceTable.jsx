import StudentRow from "./StudentRow";

function AttendanceTable({ students, setStudents, search }) {

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  //  Toggle present / absent
  const toggleStatus = (id) => {
    setStudents(
      students.map(student =>
        student.id === id
          ? {
              ...student,
              status: student.status === "present" ? "absent" : "present"
            }
          : student
      )
    );
  };

  //  Update remarks
  const updateRemark = (id, value) => {
    setStudents(
      students.map(student =>
        student.id === id
          ? { ...student, remarks: value }
          : student
      )
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="bg-indigo-600 text-white">
            <th className="px-6 py-4">Roll No</th>
            <th className="px-6 py-4">Student Name</th>
            <th className="px-6 py-4 text-center">Status</th>
            <th className="px-6 py-4">Remarks</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.map(student => (
            <StudentRow
              key={student.id}
              student={student}
              toggleStatus={toggleStatus}
              updateRemark={updateRemark}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
