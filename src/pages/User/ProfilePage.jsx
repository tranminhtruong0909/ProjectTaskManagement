import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUserById } from "../../store/slices/userSlice";
import { Spin } from "antd";
import Header from "../../components/common/Layout/Header";
import Footer from "../../components/common/Layout/Footer";
import UserProfileForm from "../../components/User/UserProfileForm";

const ProfilePage = () => {
  const dispatch = useDispatch();
  const { currentUser, loading } = useSelector((state) => state.user);

  useEffect(() => {
    if (!currentUser) {
      dispatch(fetchCurrentUserById());
    }
  }, [dispatch, currentUser]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      <Header />

      <main className="flex-1 p-6">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Thông tin cá nhân</h1>

        {loading || !currentUser ? (
          <div className="flex justify-center items-center h-64">
            <Spin size="large" tip="Đang tải..." />
          </div>
        ) : (
          <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
            <UserProfileForm user={currentUser} />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default ProfilePage;
