import React, { useEffect, useState } from "react";
import axios from "axios";

const InhouseApplication = () => {
  const [inhouseList, setInhouseList] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/api/inhouse")
      .then(res => setInhouseList(res.data))
      .catch(err => console.error("Error fetching inhouse students:", err));
  }, []);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">🏠 Inhouse Application</h2>
      <table className="table-auto w-full border border-gray-300">
        <thead className="bg-black-200">
          <tr>
            <th className="border p-2">Name</th>
            <th className="border p-2">Email</th>
            <th className="border p-2">Phone</th>
            <th className="border p-2">College</th>
            <th className="border p-2">Department</th>
            <th className="border p-2">From</th>
            <th className="border p-2">To</th>
          </tr>
        </thead>
        <tbody>
          {inhouseList.map((student, idx) => (
            <tr key={idx}>
              <td className="border p-2">{student.name}</td>
              <td className="border p-2">{student.email}</td>
              <td className="border p-2">{student.phone}</td>
              <td className="border p-2">{student.college}</td>
              <td className="border p-2">{student.department}</td>
              <td className="border p-2">{student.fromDate}</td>
              <td className="border p-2">{student.toDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default InhouseApplication;
