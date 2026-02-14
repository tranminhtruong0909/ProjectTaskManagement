// src/components/User/UserChart.jsx
import React, { useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Card, Typography, Select, Space, Button, message } from "antd";
import { DownloadOutlined } from "@ant-design/icons";

const { Title } = Typography;

const prepareChartData = (users, groupBy = "month") => {
  const dataMap = {};

  users.forEach((user) => {
    const createdDate = new Date(user.createdAt);
    let key = "";

    if (groupBy === "day") {
      key = createdDate.toISOString().slice(0, 10);
    } else if (groupBy === "month") {
      key = `${createdDate.getFullYear()}-${String(createdDate.getMonth() + 1).padStart(2, "0")}`;
    } else if (groupBy === "year") {
      key = `${createdDate.getFullYear()}`;
    }

    if (!dataMap[key]) dataMap[key] = { key, created: 0, deleted: 0 };
    dataMap[key].created += 1;

    if (user.isDeleted) {
      const deletedDate = user.updatedAt ? new Date(user.updatedAt) : createdDate;
      let deleteKey = "";
      if (groupBy === "day") deleteKey = deletedDate.toISOString().slice(0, 10);
      else if (groupBy === "month") deleteKey = `${deletedDate.getFullYear()}-${String(deletedDate.getMonth() + 1).padStart(2, "0")}`;
      else if (groupBy === "year") deleteKey = `${deletedDate.getFullYear()}`;

      if (!dataMap[deleteKey]) dataMap[deleteKey] = { key: deleteKey, created: 0, deleted: 0 };
      dataMap[deleteKey].deleted += 1;
    }
  });

  const sortedData = Object.values(dataMap).sort((a, b) => a.key.localeCompare(b.key));

  return sortedData.map((item) => ({
    ...item,
    displayLabel:
      groupBy === "day"
        ? `${item.key.slice(8, 10)}/${item.key.slice(5, 7)}/${item.key.slice(0, 4)}`
        : groupBy === "month"
        ? `${item.key.slice(5, 7)}/${item.key.slice(0, 4)}`
        : item.key,
  }));
};

const UserChart = ({ users = [] }) => {
  const [groupBy, setGroupBy] = useState("month");

  const chartData = useMemo(() => prepareChartData(users, groupBy), [users, groupBy]);

  // Hàm xuất Excel cho biểu đồ
  const exportChartToExcel = () => {
    import("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/+esm").then((xlsx) => {
      const exportData = chartData.map((item, index) => ({
        "STT": index + 1,
        "Thời gian": item.displayLabel,
        "Người dùng tạo mới": item.created,
        "Người dùng bị xóa": item.deleted,
        "Tổng thay đổi": item.created - item.deleted,
      }));

      const ws = xlsx.utils.json_to_sheet(exportData);
      ws["!cols"] = [
        { wch: 6 },   // STT
        { wch: 15 },  // Thời gian
        { wch: 20 },  // Tạo mới
        { wch: 20 },  // Bị xóa
        { wch: 15 },  // Tổng thay đổi
      ];

      const wb = xlsx.utils.book_new();
      xlsx.utils.book_append_sheet(wb, ws, "Thống kê người dùng");

      // Thêm sheet tóm tắt tổng quan
      const summary = [
        { "Thống kê tổng": "Giá trị" },
        { "Tổng người dùng từng tạo": users.length },
        { "Tổng người dùng hiện tại (chưa xóa)": users.filter(u => !u.isDeleted).length },
        { "Tổng người dùng đã xóa": users.filter(u => u.isDeleted).length },
      ];
      const wsSummary = xlsx.utils.json_to_sheet(summary);
      wsSummary["!cols"] = [{ wch: 30 }, { wch: 20 }];
      xlsx.utils.book_append_sheet(wb, wsSummary, "Tóm tắt");

      // Xuất file
      const fileName = `Thong_ke_nguoi_dung_${groupBy === "day" ? "ngay" : groupBy === "month" ? "thang" : "nam"}_${new Date().toISOString().slice(0,10)}.xlsx`;
      xlsx.writeFile(wb, fileName);

      message.success("Xuất thống kê ra Excel thành công!");
    });
  };

  return (
    <Card className="shadow-lg">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
        <Title level={3} className="m-0">
          Thống kê tạo & xóa người dùng
        </Title>

        <Space wrap>
          <Space>
            <span className="text-gray-600">Hiển thị theo:</span>
            <Select value={groupBy} onChange={setGroupBy} style={{ width: 120 }}>
              <Select.Option value="day">Ngày</Select.Option>
              <Select.Option value="month">Tháng</Select.Option>
              <Select.Option value="year">Năm</Select.Option>
            </Select>
          </Space>

          <Button
            type="primary"
            icon={<DownloadOutlined />}
            onClick={exportChartToExcel}
          >
            Xuất Excel
          </Button>
        </Space>
      </div>

      {chartData.length === 0 ? (
        <div className="text-center py-10 text-gray-500 text-lg">
          Chưa có dữ liệu người dùng để hiển thị
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={450}>
          <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="displayLabel"
              angle={chartData.length > 10 ? -45 : 0}
              textAnchor={chartData.length > 10 ? "end" : "middle"}
              height={80}
            />
            <YAxis allowDecimals={false} />
            <Tooltip
              labelFormatter={(value) =>
                groupBy === "day" ? `Ngày: ${value}` : groupBy === "month" ? `Tháng: ${value}` : `Năm: ${value}`
              }
            />
            <Legend />
            <Bar dataKey="created" name="Tạo mới" fill="#52c41a" radius={[4, 4, 0, 0]} />
            <Bar dataKey="deleted" name="Bị xóa" fill="#f5222d" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}

      <div className="mt-4 text-center text-sm text-gray-500">
        Tổng: {users.length} người dùng (bao gồm cả đã xóa) • 
        Hiện tại: {users.filter(u => !u.isDeleted).length} hoạt động • 
        Đã xóa: {users.filter(u => u.isDeleted).length}
      </div>
    </Card>
  );
};

export default UserChart;