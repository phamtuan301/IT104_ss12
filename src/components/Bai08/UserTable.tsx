import TableHeader from "./TableHeader";
import TableRow from "./Table";

const UserTable = () => {
  const users = [
    { id: 1, name: "Malcolm Lockyer", dob: "21/03/1961", gender: "Nam", address: "New york" },
    { id: 2, name: "Maria", dob: "11/02/1990", gender: "Nữ", address: "London" },
  ];

  return (
    <div className="p-6">
      <table className="w-full border-collapse border rounded-md shadow-sm">
        <TableHeader />
        <tbody>
          {users.map((u, index) => (
            <TableRow
              key={u.id}
              stt={index + 1}
              name={u.name}
              dob={u.dob}
              gender={u.gender}
              address={u.address}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;