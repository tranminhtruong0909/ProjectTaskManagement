// src/components/Task/TaskChart.jsx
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
import { Card, Typography, Select, Space, Button, message, Row, Col, Statistic } from "antd";
import { DownloadOutlined } from "@ant-design/icons";

const { Title } = Typography;

const prepareChartData = (tasks, groupBy = "month") => {
  const dataMap = {};

  tasks.forEach((task) => {
    if (task.isDeleted) return; // Bỏ qua task đã xóa

    const createdDate = new Date(task.createdAt);
    let key = "";

    if (groupBy === "day") key = createdDate.toISOString().slice(0, 10);
    else if (groupBy === "month")
      key = `${createdDate.getFullYear()}-${String(createdDate.getMonth() + 1).padStart(2, "0")}`;
    else if (groupBy === "year") key = `${createdDate.getFullYear()}`;

    if (!dataMap[key]) {
      dataMap[key] = { key, created: 0, overdue: 0 };
    }
    dataMap[key].created += 1;

    // Kiểm tra quá hạn: có dueDate, chưa hoàn thành, và dueDate < hôm nay
    if (task.dueDate && !task.isCompleted) {
      const due = new Date(task.dueDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Chỉ so sánh ngày

      if (due < today) {
        dataMap[key].overdue += 1;
      }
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

const TaskChart = ({ tasks = [] }) => {
  const [groupBy, setGroupBy] = useState("month");

  const chartData = useMemo(() => prepareChartData(tasks, groupBy), [tasks, groupBy]);

  // Tính tổng quan
  const totalCreated = tasks.filter(t => !t.isDeleted).length;
  const totalOverdue = tasks.filter(
    (t) =>
      !t.isDeleted &&
      t.dueDate &&
      !t.isCompleted &&
      new Date(t.dueDate) < new Date().setHours(0, 0, 0, 0)
  ).length;

  // Hàm xuất Excel
  const exportToExcel = () => {
    import("https://cdn.jsdelivr.net/npm/xlsx@0.18.5/+esm").then((xlsx) => {
      const exportData = chartData.map((item, idx) => ({
        "STT": idx + 1,
        "Thời gian": item.displayLabel,
        "Công việc tạo mới": item.created,
        "Công việc quá hạn": item.overdue,
      }));

      const summary = [
        { "Thông tin": "Giá trị" },
        { "Tổng công việc hiện tại": totalCreated },
        { "Công việc quá hạn hiện tại": totalOverdue },
        { "Tỷ lệ quá hạn": totalCreated > 0 ? `${((totalOverdue / totalCreated) * 100).toFixed(1)}%` : "0%" },
      ];

      const wb = xlsx.utils.book_new();

      // Sheet 1: Biểu đồ chính
      const ws1 = xlsx.utils.json_to_sheet(exportData);
      ws1["!cols"] = [{ wch: 6 }, { wch: 15 }, { wch: 20 }, { wch: 20 }];
      xlsx.utils.book_append_sheet(wb, ws1, "Tạo mới & Quá hạn");

      // Sheet 2: Tổng quan
      const ws2 = xlsx.utils.json_to_sheet(summary);
      ws2["!cols"] = [{ wch: 35 }, { wch: 20 }];
      xlsx.utils.book_append_sheet(wb, ws2, "Tổng quan");

      const fileName = `Thong_ke_qua_han_${groupBy === "day" ? "ngay" : groupBy === "month" ? "thang" : "nam"}_${new Date()
        .toISOString()
        .slice(0, 10)}.xlsx`;
      xlsx.writeFile(wb, fileName);

      message.success("Xuất biểu đồ quá hạn ra Excel thành công!");
    });
  };

  return (
    <div className="space-y-8">
      {/* Tổng quan nhanh */}
      <Row gutter={16}>
        <Col span={8}>
          <Card>
            <Statistic
              title="Tổng công việc hiện tại"
              value={totalCreated}
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Công việc quá hạn"
              value={totalOverdue}
              valueStyle={{ color: "#ff4d4f" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card>
            <Statistic
              title="Tỷ lệ quá hạn"
              value={totalCreated > 0 ? ((totalOverdue / totalCreated) * 100).toFixed(1) : 0}
              suffix="%"
              valueStyle={{ color: totalOverdue > 0 ? "#ff4d4f" : "#52c41a" }}
            />
          </Card>
        </Col>
      </Row>

      {/* Biểu đồ cột chính */}
      <Card className="shadow-lg">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <Title level={3} className="m-0">
            Công việc tạo mới & quá hạn theo thời gian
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

            <Button type="primary" icon={<DownloadOutlined />} onClick={exportToExcel}>
              Xuất Excel
            </Button>
          </Space>
        </div>

        {chartData.length === 0 ? (
          <div className="text-center py-10 text-gray-500 text-lg">
            Chưa có dữ liệu công việc để hiển thị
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
              <Bar dataKey="created" name="Công việc tạo mới" fill="#1890ff" radius={[4, 4, 0, 0]} />
              <Bar dataKey="overdue" name="Công việc quá hạn" fill="#ff4d4f" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </Card>

      <div className="text-center text-sm text-gray-500">
        * Quá hạn: Công việc có dueDate trong quá khứ, chưa hoàn thành và chưa bị xóa
      </div>
    </div>
  );
};

export default TaskChart;