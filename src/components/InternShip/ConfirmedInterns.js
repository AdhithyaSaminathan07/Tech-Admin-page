import React, { useEffect, useState } from "react";
import axios from "axios";

const ConfirmedInterns = () => {
  const [interns, setInterns] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/confirmed")
      .then((res) => {
        console.log("Fetched Confirmed Students:", res.data);
        setInterns(res.data);
      })
      .catch((err) => console.error("Error:", err));
  }, []);

  // Handle Entry button click
  const handleEntry = (id) => {
    console.log("Entry clicked for:", id);

    // Optional: Send to backend
    // axios.post(`/api/inhouse/entry/${id}`)

    // Update state so UI changes
    setInterns((prev) =>
      prev.map((student) =>
        student._id === id ? { ...student, inHouseStatus: "Entry" } : student
      )
    );
  };

  // Handle Exit button click
  const handleExit = (id) => {
    console.log("Exit clicked for:", id);

    // Optional: Send to backend
    // axios.post(`/api/inhouse/exit/${id}`)

    // Update state so UI changes
    setInterns((prev) =>
      prev.map((student) =>
        student._id === id ? { ...student, inHouseStatus: "Exit" } : student
      )
    );
  };

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">✅ Confirmed Interns</h2>
      <table className="table-auto w-full border border-gray-300">
        <thead className="bg-black-100">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">College</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">From</th>
            <th className="border p-2">To</th>
            <th className="border p-2">Status</th>
            <th className="border p-2">In-House Entry</th>
          </tr>
        </thead>
        <tbody>
          {interns.map((student, idx) => (
            <tr key={idx}>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">{student.email}</td>
              <td className="border p-2">{student.phone}</td>
              <td className="border p-2">{student.college}</td>
              <td className="border p-2">{student.department}</td>
              <td className="border p-2">{student.fromDate}</td>
              <td className="border p-2">{student.toDate}</td>
              <td className="border p-2 text-green-600 font-semibold">{student.status}</td>
              <td className="border p-2 text-center">
                {student.inHouseStatus ? (
                  <span
                    className={`font-bold ${
                      student.inHouseStatus === "Entry"
                        ? "text-green-600"
                        : "text-red-600"
                    }`}
                  >
                    {student.inHouseStatus}
                  </span>
                ) : (
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={() => handleEntry(student._id)}
                      className="bg-green-500 hover:bg-green-600 text-white font-bold px-4 py-2 rounded-md"
                    >
                      Entry
                    </button>
                    <button
                      onClick={() => handleExit(student._id)}
                      className="bg-red-500 hover:bg-red-600 text-white font-bold px-4 py-2 rounded-md"
                    >
                      Exit
                    </button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ConfirmedInterns;
