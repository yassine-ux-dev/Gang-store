import { Outlet } from "react-router-dom";
import Nav from "../../src/components/Nav";
const UserLayout = () => {
  return (
    <main className="lg:ml-16 lg:pt-0">
      <div className="p-6">
        <Outlet /> {/* This will render the nested routes */}
      </div>
    </main>
  );
};

export default UserLayout;
