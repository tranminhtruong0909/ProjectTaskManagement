// src/components/User/UserTable.jsx
import { Table, Space, Tooltip, Popconfirm, Input } from "antd";
import {
    PenIcon,
    TrashIcon,
    LockIcon,
    MagnifierIcon,
} from "@/components/common/icon";

const ROLE_MAP = {
    5: "Admin",
    6: "User",
};

const UserTable = ({
    users,
    loading,
    onEdit,
    onDelete,
    onToggleActive,
}) => {
    const columns = [
        { title: "ID", dataIndex: "id", width: 60 },

        // Username search
        {
            title: "Username",
            dataIndex: "username",
            width: 180,
            filterDropdown: ({ setSelectedKeys, selectedKeys, confirm, clearFilters }) => (
                <div style={{ padding: 8 }}>
                    <Input
                        placeholder="Tìm username"
                        value={selectedKeys[0]}
                        onChange={(e) =>
                            setSelectedKeys(e.target.value ? [e.target.value] : [])
                        }
                        onPressEnter={() => confirm()}
                        style={{ width: 188, marginBottom: 8, display: "block" }}
                    />
                    <Space>
                        <span
                            onClick={() => confirm()}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded text-xs cursor-pointer"
                        >
                            <MagnifierIcon size={14} />
                            Tìm
                        </span>
                        <span
                            onClick={() => {
                                clearFilters?.();
                                confirm();
                            }}
                            className="inline-flex items-center px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs cursor-pointer"
                        >
                            Đặt lại
                        </span>
                    </Space>
                </div>
            ),
            filterIcon: (filtered) => (
                <MagnifierIcon
                    size={16}
                    className={filtered ? "text-blue-500" : "text-gray-400"}
                />
            ),
            onFilter: (value, record) =>
                record.username?.toLowerCase().includes(value.toLowerCase()),
            render: (text, record) => (
                <div>
                    <span
                        style={{
                            color: record.isDeleted ? "#999" : undefined,
                            fontStyle: record.isDeleted ? "italic" : "normal",
                        }}
                    >
                        {text}
                    </span>
                    {record.isDeleted && (
                        <span style={{ color: "#f5222d", marginLeft: 8 }}>(Đã xóa)</span>
                    )}
                </div>
            ),
        },

        {
            title: "Tình trạng",
            dataIndex: "isDeleted",
            width: 110,
            filters: [
                { text: "Chưa xóa", value: false },
                { text: "Đã xóa", value: true },
            ],
            onFilter: (value, record) => record.isDeleted === value,
            render: (isDeleted) => (
                <span
                    style={{ color: isDeleted ? "#f5222d" : "#52c41a", fontWeight: 500 }}
                >
                    {isDeleted ? "Đã xóa" : "Hoạt động"}
                </span>
            ),
        },

        { title: "Email", dataIndex: "email" },
        { title: "Họ tên", dataIndex: "fullName", render: (v) => v || "Ẩn danh" },

        {
            title: "Role",
            dataIndex: "roleId",
            width: 100,
            filters: [
                { text: "Admin", value: 5 },
                { text: "User", value: 6 },
            ],
            onFilter: (value, record) => record.roleId === value,
            render: (v) => ROLE_MAP[v] || `Role ${v}`,
        },

        {
            title: "Trạng thái",
            dataIndex: "isActive",
            width: 110,
            filters: [
                { text: "Mở", value: true },
                { text: "Khóa", value: false },
            ],
            onFilter: (value, record) => record.isActive === value,
            render: (isActive, record) => (
                <span
                    style={{
                        color: record.isDeleted
                            ? "#999"
                            : isActive
                                ? "#52c41a"
                                : "#f5222d",
                        fontWeight: 500,
                    }}
                >
                    {isActive ? "Mở" : "Khóa"}
                </span>
            ),
        },

        {
            title: "Hành động",
            width: 160,
            fixed: "right",
            render: (_, record) => {
                const isDeleted = record.isDeleted;

                return (
                    <Space size="middle">
                        {/* ✏️ Sửa */}
                        <Tooltip title="Sửa thông tin">
                            <span
                                onClick={() => !isDeleted && onEdit(record)}
                                className={`w-9 h-9 inline-flex items-center justify-center rounded-md transition cursor-pointer
                  ${isDeleted
                                        ? "opacity-40 cursor-not-allowed"
                                        : "hover:bg-blue-50"}`}
                            >
                                <PenIcon
                                    size={18}
                                    className={`${isDeleted
                                            ? "text-gray-400"
                                            : "text-blue-500 hover:text-blue-600"
                                        }`}
                                />
                            </span>
                        </Tooltip>

                        {/* 🔒 Khóa / Mở */}
                        <Tooltip title={record.isActive ? "Khóa tài khoản" : "Mở tài khoản"}>
                            <span
                                onClick={() => !isDeleted && onToggleActive(record)}
                                className={`w-9 h-9 inline-flex items-center justify-center rounded-md transition cursor-pointer
                  ${isDeleted
                                        ? "opacity-40 cursor-not-allowed"
                                        : record.isActive
                                            ? "hover:bg-red-50"
                                            : "hover:bg-green-50"
                                    }`}
                            >
                                <LockIcon
                                    size={18}
                                    className={`${isDeleted
                                            ? "text-gray-400"
                                            : record.isActive
                                                ? "text-red-500 hover:text-red-600"
                                                : "text-green-500 hover:text-green-600"
                                        }`}
                                />
                            </span>
                        </Tooltip>

                        {/* 🗑 Xóa */}
                        <Tooltip title="Xóa user">
                            <Popconfirm
                                title="Bạn có chắc muốn xóa user này?"
                                onConfirm={() => onDelete(record.id)}
                                okText="Xóa"
                                cancelText="Hủy"
                            >
                                <span
                                    className={`w-9 h-9 inline-flex items-center justify-center rounded-md transition cursor-pointer
                    ${isDeleted
                                            ? "opacity-40 cursor-not-allowed"
                                            : "hover:bg-red-50"}`}
                                >
                                    <TrashIcon
                                        size={18}
                                        className={`${isDeleted
                                                ? "text-gray-400"
                                                : "text-red-500 hover:text-red-600"
                                            }`}
                                    />
                                </span>
                            </Popconfirm>
                        </Tooltip>
                    </Space>
                );
            },
        },
    ];

    return (
        <Table
            rowKey="id"
            columns={columns}
            dataSource={users}
            loading={loading}
            rowClassName={(record) => (record.isDeleted ? "opacity-60" : "")}
            scroll={{ x: 1300 }}
            pagination={{ pageSize: 10 }}
        />
    );
};

export default UserTable;
