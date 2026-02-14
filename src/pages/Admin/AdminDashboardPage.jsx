import { Header, Footer } from "../../components/common/Layout";
import AdminDashboard from "../../components/User/AdminDashboard";

const AdminDashboardPage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Header />

      <main className="flex-1 px-10 py-6">
        <AdminDashboard />
      </main>

      <Footer />
    </div>
  );
};

export default AdminDashboardPage;
