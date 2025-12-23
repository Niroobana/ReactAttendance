import { Link } from "react-router-dom";
    import { useState } from "react";

function Dashboard() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg text-center">
        <h1 className="text-2xl font-bold mb-4">
          Welcome to Student Attendance System
        </h1>

        <p className="text-gray-600 mb-6">
          Manage daily student attendance easily
        </p>

        <Link
          to="/attendance"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg inline-block"
        >
          Go to Attendance
        </Link>
  

      </div>
       <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-80 text-center">
        <h1 className="text-2xl font-bold mb-4">Counter</h1>
        <p className="text-xl mb-6">Count: <span className="text-indigo-600">{count}</span></p>

        <div className="flex justify-center gap-4">
          <button
            onClick={() => setCount(count + 1)}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition"
          >
            Add 1
          </button>

          <button
            onClick={() => setCount(count - 1)}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
          >
            Subtract 1
          </button>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Dashboard;
