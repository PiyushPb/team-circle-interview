// TableComponent.jsx
import React from "react";

const TableComponent = () => {
  const data = [
    {
      name: "Alisha Wyatt",
      dept: "Product Designer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
    {
      name: "Alisha Wyatt",
      dept: "Software Engineer",
      officeTime: "08:00 h",
      productive: "95.90%",
      earnings: "$32,000",
    },
  ];

  return (
    <div className="container mx-auto p-4">
      <div className="mb-4 flex justify-between items-center">
        <h2 className="text-2xl font-semibold">Team Circle</h2>
        <input
          type="text"
          className="p-2 border border-gray-300 rounded"
          placeholder="Search"
        />
      </div>
      <table className="min-w-full table-auto bg-white border-collapse border border-gray-300 rounded-md shadow-md">
        <thead>
          <tr>
            <th className="py-3 px-4 text-left font-semibold text-sm text-gray-600 border-b">
              Name
            </th>
            <th className="py-3 px-4 text-left font-semibold text-sm text-gray-600 border-b">
              Dept
            </th>
            <th className="py-3 px-4 text-left font-semibold text-sm text-gray-600 border-b">
              Office Time
            </th>
            <th className="py-3 px-4 text-left font-semibold text-sm text-gray-600 border-b">
              Productive
            </th>
            <th className="py-3 px-4 text-left font-semibold text-sm text-gray-600 border-b">
              Earnings
            </th>
            <th className="py-3 px-4 text-left font-semibold text-sm text-gray-600 border-b">
              Action
            </th>
          </tr>
        </thead>
      </table>
    </div>
  );
};

export default TableComponent;
