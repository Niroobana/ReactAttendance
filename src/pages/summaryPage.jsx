import { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

function SummaryPage() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    const all = JSON.parse(localStorage.getItem("attendance")) || {};
    const dates = Object.keys(all);
    if (dates.length) setStudents(all[dates[dates.length - 1]]);
  }, []);

  const present = students.filter(s => s.status === "present").length;
  const absent = students.filter(s => s.status === "absent").length;

  const chartData = [
    { name: "Present", count: present },
    { name: "Absent", count: absent },
  ];

  const exportCSV = () => {
    const rows = students.map(s =>
      `${s.roll},${s.name},${s.status},${s.remarks}`
    );
    const csv = ["Roll,Name,Status,Remarks", ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "attendance.csv";
    a.click();
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Attendance Summary</h1>

      <button
        onClick={exportCSV}
        className="mb-4 bg-green-600 text-white px-4 py-2 rounded"
      >
        Export CSV
      </button>
<BarChart width={300} height={200} data={[{ name: "Test", count: 5 }]}>
  <XAxis dataKey="name" />
  <YAxis />
  <Bar dataKey="count" />
</BarChart>

    </div>
  );
}

export default SummaryPage;
