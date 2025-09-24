// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const Admin = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const getUsers = async () => {
//       try {
//         const response = await axios.get("/api/admin/users", {
//           withCredentials: true,
//         });
//         setUsers(response.data.data || []);
//       } catch (err) {
//         console.error("Error fetching users:", err);
//         setError(err.response?.data?.message || err.message);
//       } finally {
//         setLoading(false);
//       }
//     };

//     getUsers();
//   }, []);

//   if (loading)
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <p className="text-lg text-gray-500">Chargement des utilisateurs...</p>
//       </div>
//     );

//   if (users.length === 0)
//     return (
//       <div className="flex items-center justify-center h-screen">
//         <p className="text-gray-500">Aucun utilisateur trouvé.</p>
//       </div>
//     );

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <h1 className="text-3xl font-bold mb-6 text-center">Admin Dashboard</h1>
//       <h2 className="text-xl font-semibold mb-4">Liste des utilisateurs</h2>

//       <div className="overflow-x-auto shadow-lg rounded-lg">
//         <table className="min-w-full bg-white border border-gray-200">
//           <thead className="bg-gray-100">
//             <tr>
//               <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">
//                 ID
//               </th>
//               <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">
//                 Email
//               </th>
//               <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">
//                 Rôle
//               </th>
//               <th className="px-4 py-2 text-left text-sm font-medium text-gray-700 border-b">
//                 Créé le
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((user) => (
//               <tr key={user._id} className="hover:bg-gray-50">
//                 <td className="px-4 py-2 border-b text-sm text-gray-800">
//                   {user._id}
//                 </td>
//                 <td className="px-4 py-2 border-b text-sm text-blue-600">
//                   {user.email}
//                 </td>
//                 <td
//                   className={`px-4 py-2 border-b text-sm font-medium ${
//                     user.role === "admin" ? "text-green-600" : "text-gray-600"
//                   }`}
//                 >
//                   {user.role}
//                 </td>
//                 <td className="px-4 py-2 border-b text-sm text-gray-500">
//                   {new Date(user.createdAt).toLocaleDateString()}
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Admin;
