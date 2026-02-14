// src/components/User/UserEditModal.jsx
import { Modal, Form, Input, Select, Upload, Checkbox, Button, message } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const { Option } = Select;

const ROLE_MAP = {
    5: "Admin",
    6: "User",
};

const UserEditModal = ({
    open,
    onCancel,
    onSubmit,
    editingUser,
    form,
    changePassword,
    setChangePassword,
}) => {
    return (
        <Modal
            open={open}
            title="Cập nhật user"
            onCancel={onCancel}
            onOk={onSubmit}
            okText="Lưu"
            cancelText="Hủy"
            width={600}
        >
            <Form form={form} layout="vertical">
                <Form.Item name="username" label="Username" rules={[{ required: true }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="email" label="Email" rules={[{ required: true, type: "email" }]}>
                    <Input />
                </Form.Item>
                <Form.Item name="fullName" label="Họ tên">
                    <Input />
                </Form.Item>
                <Form.Item name="roleId" label="Quyền" rules={[{ required: true }]}>
                    <Select>
                        <Option value={5}>Admin</Option>
                        <Option value={6}>User</Option>
                    </Select>
                </Form.Item>
                <Form.Item name="isActive" label="Trạng thái" rules={[{ required: true }]}>
                    <Select>
                        <Option value={true}>Mở</Option>
                        <Option value={false}>Khóa</Option>
                    </Select>
                </Form.Item>

                <Form.Item>
                    <Checkbox checked={changePassword} onChange={(e) => setChangePassword(e.target.checked)}>
                        Đổi mật khẩu
                    </Checkbox>
                </Form.Item>
                {changePassword && (
                    <Form.Item name="passwordHash" label="Mật khẩu mới" rules={[{ required: true }]}>
                        <Input.Password />
                    </Form.Item>
                )}

                <Form.Item
                    name="avatar"
                    label="Ảnh đại diện"
                    valuePropName="fileList"
                    getValueFromEvent={(e) => e?.fileList}
                >
                    <Upload listType="picture" beforeUpload={() => false}>
                        <Button icon={<UploadOutlined />}>Chọn ảnh</Button>
                    </Upload>
                </Form.Item>
            </Form>
        </Modal>
    );
};

export default UserEditModal;