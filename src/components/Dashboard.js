import React from "react";
import SendFormBox from "./InternShip/SendFormBox";

const InternshipPage = () => {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4 text-white">Admin Dashboard</h1>
      <div className="grid grid-cols-1 gap-4">
        <SendFormBox defaultLink="https://in-house-admission-form.vercel.app/" />
      </div>
    </div>
  );
};

export default InternshipPage;
