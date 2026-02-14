import React from "react";
import { Form, Input, Button, message } from "antd";
import {
  MailOutlined,
  LockOutlined,
  UserOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { registerUser, clearError } from "../../store/slices/authSlice";

const RegisterForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => state.auth);

  const onFinish = async (values) => {
    try {
      // ⚠️ PAYLOAD ĐÚNG 100% BACKEND
      const payload = {
        email: values.email,
        username: values.username,
        passwordHash: values.password,
        fullName: values.fullName,
      };

      await dispatch(registerUser(payload)).unwrap();

      message.success("Đăng ký thành công! Vui lòng đăng nhập.");
      navigate("/login");
    } catch (err) {
      message.error(err || "Đăng ký thất bại!");
    }
  };

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">
        Đăng ký tài khoản
      </h2>
      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
          {error}
        </div>
      )}
      <Form
        name="register_form"
        layout="vertical"
        requiredMark={false}
        onFinish={onFinish}
        onValuesChange={() => error && dispatch(clearError())}
      >
        {/* ===== Full Name ===== */}
        <Form.Item
          name="fullName"
          label={<span className="text-gray-500 font-bold">Họ và tên</span>}
          rules={[{ required: true, message: "Vui lòng nhập họ và tên!" }]}
        >
          <Input
            placeholder="Nhập họ và tên"
            prefix={<UserOutlined style={{ color: "#9CA3AF" }} />}
            className="h-12 text-base"
          />
        </Form.Item>

        {/* ===== Username ===== */}
        <Form.Item
          name="username"
          label={
            <span className="text-gray-500 font-bold">Tên đăng nhập</span>
          }
          rules={[
            { required: true, message: "Vui lòng nhập tên đăng nhập!" },
            { min: 4, message: "Tên đăng nhập tối thiểu 4 ký tự!" },
          ]}
        >
          <Input
            placeholder="Nhập tên đăng nhập"
            prefix={<UserOutlined style={{ color: "#9CA3AF" }} />}
            className="h-12 text-base"
          />
        </Form.Item>

        {/* ===== Email ===== */}
        <Form.Item
          name="email"
          label={<span className="text-gray-500 font-bold">Email</span>}
          rules={[
            { required: true, message: "Vui lòng nhập email!" },
            { type: "email", message: "Email không hợp lệ!" },
          ]}
        >
          <Input
            placeholder="Nhập email"
            prefix={<MailOutlined style={{ color: "#9CA3AF" }} />}
            className="h-12 text-base"
          />
        </Form.Item>

        {/* ===== Password ===== */}
        <Form.Item
          name="password"
          label={<span className="text-gray-500 font-bold">Mật khẩu</span>}
          rules={[
            { required: true, message: "Vui lòng nhập mật khẩu!" },
            { min: 6, message: "Mật khẩu tối thiểu 6 ký tự!" },
          ]}
        >
          <Input.Password
            placeholder="Nhập mật khẩu"
            prefix={<LockOutlined style={{ color: "#9CA3AF" }} />}
            iconRender={(visible) =>
              visible ? (
                <EyeTwoTone twoToneColor="#4850E4" />
              ) : (
                <EyeInvisibleOutlined style={{ color: "#9CA3AF" }} />
              )
            }
            className="h-12 text-base"
          />
        </Form.Item>

        {/* ===== Confirm Password ===== */}
        <Form.Item
          name="confirmPassword"
          label={
            <span className="text-gray-500 font-bold">
              Xác nhận mật khẩu
            </span>
          }
          dependencies={["password"]}
          rules={[
            { required: true, message: "Vui lòng xác nhận mật khẩu!" },
            ({ getFieldValue }) => ({
              validator(_, value) {
                if (!value || getFieldValue("password") === value) {
                  return Promise.resolve();
                }
                return Promise.reject(
                  new Error("Mật khẩu xác nhận không khớp!")
                );
              },
            }),
          ]}
        >
          <Input.Password
            placeholder="Nhập lại mật khẩu"
            prefix={<LockOutlined style={{ color: "#9CA3AF" }} />}
            iconRender={(visible) =>
              visible ? (
                <EyeTwoTone twoToneColor="#4850E4" />
              ) : (
                <EyeInvisibleOutlined style={{ color: "#9CA3AF" }} />
              )
            }
            className="h-12 text-base"
          />
        </Form.Item>

        {/* ===== Submit ===== */}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            className="h-12 font-medium text-white rounded-lg"
            style={{ backgroundColor: "#4850E4", borderColor: "#4850E4" }}
          >
            Đăng ký
          </Button>
        </Form.Item>

        {/* ===== Login Link ===== */}
        <p className="text-center text-sm text-gray-500">
          Đã có tài khoản?{" "}
          <Link
            to="/login"
            className="hover:underline font-medium"
            style={{ color: "#4850E4" }}
          >
            Đăng nhập ngay
          </Link>
        </p>
      </Form>
    </div>
  );
};

export default RegisterForm;
