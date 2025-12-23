import { useState, useEffect } from "react";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceTable from "../components/AttendanceTable";

// Initial static data
const initialStudents = [
  { id: 1, roll: "001", name: "Alice Johnson", status: "present", remarks: "" },
  { id: 2, roll: "002", name: "Bob Smith", status: "absent", remarks: "Sick leave" },
  { id: 3, roll: "003", name: "Chitra Kumar", status: "present", remarks: "" },
];

function AttendancePage() {
  // Load from localStorage OR fallback to initialStudents
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("students");
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [search, setSearch] = useState("");

  // Save students state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Attendance Form */}
      <AttendanceForm
        students={students}
        setStudents={setStudents}
        search={search}
        setSearch={setSearch}
      />

      {/* Attendance Table */}
      <AttendanceTable
        students={students}
        setStudents={setStudents}
        search={search}
      />
    </div>
  );
}

export default AttendancePage;
