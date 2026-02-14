// src/pages/Error/AccountLocked.jsx
import React from "react";
import { Button } from "antd";
import { LockOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

const AccountLocked = () => {
  const navigate = useNavigate();

 
  const handleLogout = () => {
    localStorage.clear(); // Xóa token, user, mọi thứ
    window.location.href = "/login"; // Force reload trang login mới hoàn toàn
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="bg-white rounded-2xl shadow-xl p-10 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 text-red-600 p-4 rounded-full">
            <LockOutlined className="text-3xl" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Tài khoản đã bị khóa
        </h1>

        <p className="text-gray-500 mb-8 leading-relaxed">
          Tài khoản của bạn hiện đang bị vô hiệu hóa.<br />
          Vui lòng liên hệ quản trị viên để được hỗ trợ mở khóa.
        </p>

        {/* Chỉ giữ lại 1 nút Đăng xuất duy nhất */}
        <Button
          type="primary"
          danger
          size="large"
          onClick={handleLogout}
          className="h-12 rounded-lg font-medium text-base w-full"
          style={{ maxWidth: "320px" }}
        >
          Đăng xuất
        </Button>

        {/* Nếu sau này muốn thêm lại nút "Liên hệ admin" hoặc thông tin hỗ trợ thì thêm ở đây */}
        {/* <p className="text-sm text-gray-400 mt-6">
          Liên hệ: admin@example.com
        </p> */}
      </div>
    </div>
  );
};

export default AccountLocked;