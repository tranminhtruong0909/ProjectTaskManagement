import { Form, Input, Button } from "antd";
import {
  MailOutlined,
  GoogleOutlined,
  FacebookOutlined,
  AppleOutlined,
} from "@ant-design/icons";

const ForgotPasswordForm = () => {

  return (
    <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
      {/* Title */}
      <h2 className="text-2xl font-bold text-center mb-6 flex items-center justify-center">
        Quên mật khẩu
      </h2>

      <Form
        name="forgot_password_form"
        layout="vertical"
        requiredMark={false}
      >
        {/* Email */}
        <Form.Item
          name="email"
          label={<span className="text-gray-500 font-bold">Email</span>}
          rules={[
            { required: true, message: "Vui lòng nhập email!" },
            { type: "email", message: "Email không hợp lệ!" },
          ]}
        >
          <Input
            placeholder="Nhập email của bạn"
            prefix={<MailOutlined style={{ color: "#9CA3AF" }} />}
            className="h-12 text-base"
          />
        </Form.Item>

        {/* Submit */}
        <Form.Item>
          <Button
            type="primary"
            htmlType="submit"
            block
            className="h-10 font-medium text-white"
            style={{ backgroundColor: "#4850E4", borderColor: "#4850E4" }}
          >
            Gửi liên kết khôi phục
          </Button>
        </Form.Item>

        {/* Divider */}
        <div className="flex items-center gap-2 my-4">
          <div className="flex-1 border-t border-gray-200" />
          <span className="text-gray-400 text-sm">HOẶC</span>
          <div className="flex-1 border-t border-gray-200" />
        </div>

        {/* Social login */}
        <div className="flex justify-center gap-4 mb-4">
          <Button
            shape="circle"
            icon={<GoogleOutlined style={{ color: "#DB4437" }} />}
            className="border-gray-300"
          />
          <Button
            shape="circle"
            icon={<FacebookOutlined style={{ color: "#1877F2" }} />}
            className="border-gray-300"
          />
          <Button
            shape="circle"
            icon={<AppleOutlined style={{ color: "#000000" }} />}
            className="border-gray-300"
          />
        </div>

        {/* Links */}
        <p className="text-center text-sm mb-2 text-gray-500">
          Nhớ mật khẩu?{" "}
          <a
            href="/login"
            className="hover:underline"
            style={{ color: "#4850E4" }}
          >
            Đăng nhập ngay
          </a>
        </p>
        <p className="text-center text-sm text-gray-500">
          Chưa có tài khoản?{" "}
          <a
            href="/register"
            className="hover:underline"
            style={{ color: "#4850E4" }}
          >
            Đăng ký ngay
          </a>
        </p>
      </Form>
    </div>
  );
};

export default ForgotPasswordForm;
