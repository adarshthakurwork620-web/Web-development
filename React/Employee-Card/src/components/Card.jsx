import React from "react";

const Card = ({ users, toggleStatus }) => {
  console.log(users);
  return (
    <>
      {users?.map((user) => {
        return (
          <div
            key={user.empId}
            className="w-72 bg-gray-100 border p-4 rounded-2xl shadow-lg"
          >
            <div className="h-52 w-full overflow-hidden rounded-xl">
              <img
                className="h-full w-full object-top object-fill"
                src={user.image}
                alt={user.name}
              />
            </div>

            <div className="mt-3">
              <h1 className="text-xl font-bold">
                {user.name}
              </h1>

              <p>Employee ID: {user.empId}</p>

              <p>Experience: {user.experience}</p>

              <p>Salary: ₹{user.salary}</p>

              <p
                className={`font-bold ${
                  user.status === "Active"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                Status: {user.status}
              </p>

              <button
                onClick={() => toggleStatus(user.empId)}
                className={`w-full mt-3 p-2 rounded-lg text-white cursor-pointer ${
                  user.status === "Active"
                    ? "bg-red-500"
                    : "bg-green-500"
                }`}
              >
                {user.status === "Active"
                  ? "Deactivate"
                  : "Activate"}
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
};

export default Card;