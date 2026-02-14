// src/components/User/AdminDashboard.jsx
import { useEffect, useState } from "react";
import { Button, Dropdown, Typography, message } from "antd";
import { UnorderedListOutlined, DownOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchAllUsersIncludingDeleted,
    updateUserThunk,
    deleteUserThunk,
} from "../../store/slices/userSlice";
import { fetchTaskItems } from "../../store/slices/taskItemSlice";

import UserTable from "./UserTable";
import UserEditModal from "./UserEditModal";
import UserChart from "./UserChart";
import TaskChart from "./TaskChart";
import { Form } from "antd";

const { Title } = Typography;

const AdminDashboard = () => {
    const dispatch = useDispatch();
    const { allUsersIncludingDeleted: users, loading: userLoading } = useSelector((state) => state.user);
    const { taskItems = [], loading: taskLoading } = useSelector((state) => state.taskItem || {});

    const [activeView, setActiveView] = useState("users");
    const [modalOpen, setModalOpen] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [changePassword, setChangePassword] = useState(false);
    const [form] = Form.useForm();

    useEffect(() => {
        dispatch(fetchAllUsersIncludingDeleted());
    }, [dispatch]);

    useEffect(() => {
        if (activeView === "users") dispatch(fetchAllUsersIncludingDeleted());
        if (activeView === "taskChart") dispatch(fetchTaskItems());
    }, [activeView, dispatch]);

    const handleEdit = (user) => {
        if (user.isDeleted) {
            message.warning("Không thể sửa tài khoản đã xóa");
            return;
        }
        setEditingUser(user);
        setChangePassword(false);
        form.setFieldsValue({
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            roleId: user.roleId,
            isActive: user.isActive,
            avatar: user.avatarUrl ? [{ uid: "-1", name: "avatar.png", status: "done", url: user.avatarUrl }] : [],
        });
        setModalOpen(true);
    };

    const handleSubmit = async () => {
        try {
            const values = await form.validateFields();
            const payload = {
                id: editingUser.id,
                username: values.username,
                email: values.email,
                fullName: values.fullName || null,
                avatarUrl: values.avatar?.[0]?.url || null,
                roleId: values.roleId,
                role: { id: values.roleId, name: values.roleId === 5 ? "Admin" : "User" },
                isActive: values.isActive,
                passwordHash: changePassword ? values.passwordHash : editingUser.passwordHash,
            };

            await dispatch(updateUserThunk({ id: editingUser.id, data: payload })).unwrap();
            message.success("Cập nhật thành công");

            // QUAN TRỌNG: Reload lại danh sách user
            dispatch(fetchAllUsersIncludingDeleted());

            setModalOpen(false);
            form.resetFields();
        } catch (err) {
            message.error("Cập nhật thất bại");
        }
    };

    const handleToggleActive = async (user) => {
        if (user.isDeleted) return message.warning("Không thể thay đổi tài khoản đã xóa");

        const payload = {
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName || null,
            avatarUrl: user.avatarUrl || null,
            roleId: user.roleId,
            role: { id: user.roleId, name: user.roleId === 5 ? "Admin" : "User" },
            isActive: !user.isActive,
            passwordHash: user.passwordHash,
        };

        try {
            await dispatch(updateUserThunk({ id: user.id, data: payload })).unwrap();
            message.success(user.isActive ? "Đã khóa tài khoản" : "Đã mở khóa tài khoản");

            // QUAN TRỌNG: Reload lại dữ liệu
            dispatch(fetchAllUsersIncludingDeleted());
        } catch (err) {
            message.error("Thay đổi thất bại");
        }
    };

    const handleDelete = async (id) => {
        try {
            await dispatch(deleteUserThunk(id)).unwrap();
            message.success("Xóa thành công");

            // QUAN TRỌNG: Reload lại danh sách
            dispatch(fetchAllUsersIncludingDeleted());
        } catch (err) {
            message.error("Xóa thất bại");
        }
    };

    const menuItems = [
        { key: "userChart", label: "Biểu đồ người dùng", onClick: () => setActiveView("userChart") },
        { key: "taskChart", label: "Biểu đồ công việc", onClick: () => setActiveView("taskChart") },
    ];

    return (
        <div className="p-6 bg-white rounded-xl shadow">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <Title level={3} style={{ margin: 0 }}>Quản lý người dùng</Title>
                    <Dropdown menu={{ items: menuItems }} trigger={["click"]}>
                        <Button type="text" icon={<UnorderedListOutlined />} size="large">
                            <DownOutlined />
                        </Button>
                    </Dropdown>
                </div>
                {activeView !== "users" && (
                    <Button onClick={() => setActiveView("users")}>
                        Quay lại danh sách
                    </Button>
                )}
            </div>

            {activeView === "users" && (
                <>
                    <UserTable
                        users={users}
                        loading={userLoading}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                        onToggleActive={handleToggleActive}
                    />
                    <UserEditModal
                        open={modalOpen}
                        onCancel={() => {
                            setModalOpen(false);
                            form.resetFields();
                        }}
                        onSubmit={handleSubmit}
                        editingUser={editingUser}
                        form={form}
                        changePassword={changePassword}
                        setChangePassword={setChangePassword}
                    />
                </>
            )}

            {activeView === "userChart" && <UserChart users={users} />}
            {activeView === "taskChart" && (
                taskLoading ? (
                    <div className="text-center py-20 text-lg text-gray-500">Đang tải...</div>
                ) : (
                    <TaskChart tasks={taskItems} />
                )
            )}
        </div>
    );
};

export default AdminDashboard;