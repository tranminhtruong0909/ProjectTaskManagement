// src/components/common/Header.jsx
import { useEffect, useMemo } from "react";
import { Input, Avatar, Badge, Dropdown } from "antd";
import { BellOutlined, SearchOutlined, UserOutlined, LogoutOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchCurrentUserById } from "../../../store/slices/userSlice";
import { logoutUser } from "../../../store/slices/authSlice";

const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/149/149071.png";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentUser, loading: userLoading } = useSelector((state) => state.user);
  const { loading: authLoading } = useSelector((state) => state.auth);

  // Chỉ fetch current user khi chưa có data và không đang loading
  useEffect(() => {
    if (!currentUser && !userLoading) {
      dispatch(fetchCurrentUserById());
    }
  }, [dispatch, currentUser, userLoading]);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("Logout error:", err);
      navigate("/login", { replace: true });
    }
  };

  // Tên hiển thị - dùng memo để tránh tính toán thừa
  const displayName = useMemo(
    () => currentUser?.fullName?.trim() || currentUser?.username || "Ẩn danh",
    [currentUser]
  );

  // Xử lý avatar: hỗ trợ base64 (từ UserProfileForm), URL, fallback an toàn
  const avatarSrc = useMemo(() => {
    const avatarData = currentUser?.avatar || currentUser?.avatarUrl;

    if (!avatarData) return DEFAULT_AVATAR;

    // Đã là URL đầy đủ → dùng luôn
    if (
      typeof avatarData === "string" &&
      (avatarData.startsWith("http") ||
        avatarData.startsWith("https") ||
        avatarData.startsWith("data:image"))
    ) {
      return avatarData;
    }

    // Base64 thuần (như trong UserProfileForm) → thêm prefix
    if (typeof avatarData === "string") {
      try {
        // Kiểm tra cơ bản xem có phải base64 hợp lệ không
        atob(avatarData); // throw nếu không hợp lệ
        return `data:image/jpeg;base64,${avatarData}`; // dùng jpeg như UserProfileForm
      } catch {
        console.warn("Avatar base64 không hợp lệ:", avatarData.substring(0, 50));
        return DEFAULT_AVATAR;
      }
    }

    // Các trường hợp khác (array byte, object Buffer, ...) → fallback
    return DEFAULT_AVATAR;
  }, [currentUser?.avatar, currentUser?.avatarUrl]);

  // Lấy role từ localStorage (fallback như code cũ)
  const userRole = localStorage.getItem("role");

  const handleLogoClick = () => {
    if (userRole === "Admin") {
      navigate("/admin");
    } else if (userRole) {
      navigate("/workspace");
    } else {
      navigate("/");
    }
  };

  const menuItems = [
    {
      key: "profile",
      icon: <UserOutlined />,
      label: "Thông tin cá nhân",
      onClick: () => navigate("/profile"),
    },
    { type: "divider" },
    {
      key: "logout",
      icon: <LogoutOutlined />,
      label: authLoading ? "Đang đăng xuất..." : "Đăng xuất",
      danger: true,
      disabled: authLoading,
      onClick: handleLogout,
    },
  ];

  return (
    <header className="w-full py-5 flex items-center justify-between px-6 md:px-10 bg-white border-b border-gray-200 shadow-sm">
      {/* Logo + tên app */}
      <div
        className="flex items-center gap-3 cursor-pointer select-none"
        onClick={handleLogoClick}
      >
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-xl shadow-md">
          K
        </div>
        <span className="text-xl font-bold text-gray-800 hidden sm:block">Logo</span>
      </div>

      {/* Phần bên phải: search + notification + profile */}
      <div className="flex items-center gap-5 md:gap-7">
        {/* Search */}
        <div className="w-56 md:w-72">
          <Input
            prefix={<SearchOutlined className="text-gray-400" />}
            placeholder="Tìm kiếm nhanh..."
            allowClear
            className="rounded-full h-10 border-gray-300 focus:border-indigo-500 focus:shadow-indigo-200/50 transition-all"
          />
        </div>

        {/* Notification */}
        <Badge count={3} size="small" offset={[0, 6]}>
          <BellOutlined
            className="text-2xl text-gray-600 cursor-pointer hover:text-indigo-600 transition-colors"
          />
        </Badge>

        {/* Profile Dropdown */}
        <Dropdown menu={{ items: menuItems }} trigger={["click"]} placement="bottomRight">
          <div className="flex items-center gap-3 cursor-pointer select-none px-3 py-2 rounded-xl hover:bg-gray-50 transition-all">
            <Avatar
              size="large"
              src={avatarSrc}
              icon={!avatarSrc || avatarSrc === DEFAULT_AVATAR ? <UserOutlined /> : null}
              className="border-2 border-gray-200 shadow-sm"
            />
            <div className="hidden sm:flex flex-col leading-tight">
              <span className="text-sm font-semibold text-gray-800">
                {userLoading ? (
                  <span className="text-gray-400">Đang tải...</span>
                ) : (
                  displayName
                )}
              </span>
              <span className="text-xs text-gray-500 truncate max-w-[180px]">
                {currentUser?.email || "—"}
              </span>
            </div>
          </div>
        </Dropdown>
      </div>
    </header>
  );
};

export default Header;