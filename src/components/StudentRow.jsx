function StudentRow({ student, toggleStatus, updateRemark }) {
  const isPresent = student.status === "present";

  return (
    <tr className={`border-b ${isPresent ? "bg-green-50" : "bg-red-50"}`}>
      <td className="px-6 py-4">{student.roll}</td>
      <td className="px-6 py-4">{student.name}</td>

      <td className="px-6 py-4 text-center">
        <button
          onClick={() => toggleStatus(student.id)}
          className={`px-4 py-1 rounded-full text-white ${
            isPresent ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {isPresent ? "Present" : "Absent"}
        </button>
      </td>

      <td className="px-6 py-4">
        <input
          type="text"
          value={student.remarks}
          onChange={(e) => updateRemark(student.id, e.target.value)}
          placeholder="Add remarks..."
          className="w-full px-2 py-1 border rounded"
        />
      </td>
    </tr>
  );
}

export default StudentRow;
