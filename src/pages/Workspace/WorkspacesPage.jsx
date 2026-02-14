// src/pages/WorkspacesPage.jsx (hoặc đường dẫn tương ứng)

import { Header, Footer } from "../../components/common/Layout";
import WorkSpaceForm from "../../components/Workspace/WorkSpaceForm";


const WorkspacesPage = () => {

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 px-10 py-6">
        <WorkSpaceForm />
      </main>
      
      <Footer />
    </div>
  );
};

export default WorkspacesPage;