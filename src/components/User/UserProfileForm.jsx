import { useState } from "react";
import { Form, Input, Button, Avatar, message, Tooltip, Spin } from "antd";
import { UserOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { updateUserThunk, fetchCurrentUserById } from "../../store/slices/userSlice";
import { motion } from "framer-motion";

const ROLE_MAP = {
  5: "Admin",
  6: "User",
};

const UserProfileForm = ({ user, loading: userLoading }) => {
  const dispatch = useDispatch();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);

  // Preview ảnh
  const [avatarPreview, setAvatarPreview] = useState(
    user?.avatar ? `data:image/jpeg;base64,${user.avatar}` : null
  );

  // Base64 sạch để gửi (nếu có thay đổi)
  const [newAvatarBase64, setNewAvatarBase64] = useState(null);

  if (userLoading) {
    return <Spin tip="Đang tải dữ liệu..." className="w-full text-center my-20" />;
  }

  const initialValues = {
    username: user.username || "",
    email: user.email || "",
    fullName: user.fullName || "",
    passwordHash: "", // luôn để trống ban đầu
  };

  const handleAvatarClick = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = e.target.files?.[0];
      if (!file) return;

      if (file.size > 2 * 1024 * 1024) {
        message.error("Ảnh tối đa 2MB!");
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        const full = reader.result;
        setAvatarPreview(full);
        setNewAvatarBase64(full.split(",")[1]); // base64 sạch
      };
      reader.readAsDataURL(file);
    };
    input.click();
  };

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields();
      setLoading(true);

      const payload = {
        id: user.id,
        username: values.username.trim(),
        email: values.email.trim(),
        fullName: values.fullName?.trim() || null,

        role: {
          id: user.roleId,
          name: ROLE_MAP[user.roleId] || "User",
        },

        passwordHash: values.passwordHash || user.passwordHash,

        ...(newAvatarBase64 ? { avatar: newAvatarBase64 } : {}),

      };

      // Debug: in ra chính xác những gì gửi đi
      console.log("Payload gửi lên API:", JSON.stringify(payload, null, 2));

      await dispatch(updateUserThunk({ id: user.id, data: payload })).unwrap();

      message.success("Cập nhật thông tin thành công!");

      dispatch(fetchCurrentUserById());

      form.setFieldsValue({ passwordHash: "" });
      setNewAvatarBase64(null); // reset để lần sau phải chọn lại nếu muốn đổi

    } catch (err) {
      
      message.error("Cập nhật thất bại. Vui lòng kiểm tra console (F12 → Console)");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Spin spinning={loading} tip="Đang cập nhật...">
      <Form
        form={form}
        layout="vertical"
        initialValues={initialValues}
        className="bg-white p-8 max-w-3xl mx-auto rounded-xl shadow-lg"
      >
        {/* Avatar section */}
        <div className="flex flex-col items-center mb-8">
          <motion.div whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.94 }}>
            <Avatar
              size={128}
              src={avatarPreview}
              icon={!avatarPreview && <UserOutlined />}
              className="cursor-pointer border-4 border-indigo-500 shadow-xl hover:border-indigo-600 transition-all"
              onClick={handleAvatarClick}
            />
          </motion.div>
          <p className="mt-3 text-gray-600">Nhấn vào ảnh để thay đổi avatar (tối đa 2MB)</p>

          <Tooltip title={`Quyền: ${ROLE_MAP[user.roleId] || "Không xác định"}`}>
            <Button type="primary" disabled className="mt-5 px-10">
              {ROLE_MAP[user.roleId] || "User"}
            </Button>
          </Tooltip>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Form.Item label="Username" name="username" rules={[{ required: true }]}>
            <Input size="large" />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[{ required: true }, { type: "email" }]}
          >
            <Input size="large" />
          </Form.Item>

          <Form.Item label="Họ tên" name="fullName" rules={[{ required: true }]}>
            <Input size="large" />
          </Form.Item>

          <Form.Item
            label="Mật khẩu mới"
            name="passwordHash"
            extra="Để trống nếu không muốn thay đổi mật khẩu"
          >
            <Input.Password size="large" placeholder="Nhập mật khẩu mới (tùy chọn)" />
          </Form.Item>
        </div>

        <div className="text-center mt-10">
          <Button
            type="primary"
            size="large"
            onClick={handleSubmit}
            loading={loading}
            className="px-12 py-6 text-lg font-medium"
          >
            Cập nhật thông tin
          </Button>
        </div>
      </Form>
    </Spin>
  );
};

export default UserProfileForm;