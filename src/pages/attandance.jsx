import { useState,useEffect } from "react";
import Header from "../components/header";
import AttendanceForm from "../components/AttendanceForm";
import AttendanceTable from "../components/AttendanceTable";
// import { useNavigate } from "react-router-dom";
function AttendancePage() {
  // const navigate = useNavigate(); 

  //  Initial static data
  const initialStudents = [
    { id: 1, roll: "001", name: "Alice", status: "present", remarks: "" },
    { id: 2, roll: "002", name: "Bob", status: "absent", remarks: "Sick leave" },
    { id: 3, roll: "003", name: "Chitra", status: "present", remarks: "" },
  ];

  //  Convert to state
  // const [students, setStudents] = useState(initialStudents);
  //  const [search, setSearch] = useState("");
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
    <div className="min-h-screen bg-gray-100">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <AttendanceForm
          search={search}
          setSearch={setSearch}
          students={students}
           setStudents={setStudents}

        />

        <AttendanceTable
          students={students}
          setStudents={setStudents}
          search={search}

        />
      </main>
      <button
  onClick={() => navigate("/summary")}
  className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
>
  View Summary
</button>

    </div>
  );
}

export default AttendancePage;
