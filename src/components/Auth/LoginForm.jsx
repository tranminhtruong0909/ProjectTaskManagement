// LoginForm.jsx
import React, { useEffect } from "react";
import { Form, Input, Button, Checkbox, message } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import {
  MailOutlined,
  LockOutlined,
  EyeInvisibleOutlined,
  EyeTwoTone,
} from "@ant-design/icons";
import { loginUser } from "../../store/slices/authSlice";

const LoginForm = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error, isAuthenticated, role } = useSelector(
    (state) => state.auth
  );
  
  const onFinish = async (values) => {
    try {
      await dispatch(
        loginUser({
          identifier: values.username,
          passwordHash: values.password,
        })
      ).unwrap();

      message.success("Đăng nhập thành công!");
    } catch (err) {
      message.error(
        err?.message ||
        "Đăng nhập thất bại! Vui lòng kiểm tra lại thông tin."
      );
    }
  };
  if (isAuthenticated) return null;
  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
      <h2 className="text-2xl font-bold text-center mb-6">Đăng nhập</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-md text-sm">
          {typeof error === "string"
            ? error
            : error.message || "Có lỗi xảy ra! Vui lòng thử lại."}
        </div>
      )}

      <Form
        name="login_form"
        initialValues={{ remember: true }}
        onFinish={onFinish}
        layout="vertical"
        requiredMark={false}
        className="space-y-4"
      >
        <Form.Item
          name="username"
          label={<span className="text-gray-500 font-bold">Tên đăng nhập</span>}
          rules={[
            { required: true, message: "Vui lòng nhập tên đăng nhập!" },
          ]}
        >
          <Input
            placeholder="Nhập tên đăng nhập của bạn"
            prefix={<MailOutlined style={{ color: "#9CA3AF" }} />}
            className="h-12 text-base"
            size="large"
          />
        </Form.Item>

        <Form.Item
          name="password"
          label={<span className="text-gray-500 font-bold">Mật khẩu</span>}
          rules={[{ required: true, message: "Vui lòng nhập mật khẩu!" }]}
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
            size="large"
          />
        </Form.Item>

        <div className="flex justify-between items-center mb-4">
          <Form.Item name="remember" valuePropName="checked" noStyle>
            <Checkbox style={{ color: "#4850E4" }}>Nhớ đăng nhập</Checkbox>
          </Form.Item>

 
        </div>

        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            loading={loading}
            className="h-12 font-medium text-white rounded-lg"
            style={{
              backgroundColor: "#4850E4",
              borderColor: "#4850E4",
            }}
            size="large"
          >
            {loading ? "Đang đăng nhập..." : "Đăng nhập"}
          </Button>
        </Form.Item>

        <p className="text-center text-sm mb-4 text-gray-500">
          Chưa có tài khoản?{" "}
          <Link
            to="/register"
            className="hover:underline font-medium"
            style={{ color: "#4850E4" }}
          >
            Đăng ký ngay
          </Link>
        </p>
      </Form>
    </div>
  );
};

export default LoginForm;
