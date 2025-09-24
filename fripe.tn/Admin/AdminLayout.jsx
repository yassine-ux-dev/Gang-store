import { Outlet } from "react-router-dom";
import { AdminSidebar } from "./Sidebar/admin-sidebar";

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <AdminSidebar />
      <main className="lg:ml-16 pt-16 lg:pt-0">
        <div className="p-6">
          <Outlet /> {/* This will render the nested routes */}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
