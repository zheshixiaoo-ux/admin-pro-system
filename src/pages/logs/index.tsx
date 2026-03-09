import { useEffect, useState } from "react";
import { Button, Card, Form, Input, Select, Space, Table, Tag } from "antd";
import type { ColumnsType } from "antd/es/table";
import { queryLogs, type LogItem } from "@/api/mockLogs";

type QueryState = {
  operator: string;
  module: string;
  action: string;
};

export default function Logs() {
  const [form] = Form.useForm<QueryState>();

  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<LogItem[]>([]);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  async function fetchData(nextPage = page, nextPageSize = pageSize) {
    setLoading(true);
    try {
      const values = form.getFieldsValue();
      const res = await queryLogs({
        page: nextPage,
        pageSize: nextPageSize,
        operator: values.operator || "",
        module: values.module || "",
        action: values.action || "",
      });

      setList(res.list);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    form.setFieldsValue({
      operator: "",
      module: "",
      action: "",
    });
    fetchData(1, pageSize);
  }, []);

  const columns: ColumnsType<LogItem> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      width: 80,
    },
    {
      title: "操作人",
      dataIndex: "operator",
      key: "operator",
      width: 120,
    },
    {
      title: "模块",
      dataIndex: "module",
      key: "module",
      width: 140,
      render: (v) => <Tag>{v}</Tag>,
    },
    {
      title: "操作类型",
      dataIndex: "action",
      key: "action",
      width: 120,
      render: (v) => {
        const colorMap: Record<string, string> = {
          新增: "green",
          编辑: "blue",
          删除: "red",
          登录: "gold",
        };
        return <Tag color={colorMap[v] || "default"}>{v}</Tag>;
      },
    },
    {
      title: "描述",
      dataIndex: "description",
      key: "description",
    },
    {
      title: "时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 220,
      render: (v) => new Date(v).toLocaleString(),
    },
  ];

  return (
    <Card title="系统日志">
      <Form
        form={form}
        layout="inline"
        style={{ marginBottom: 16, rowGap: 12 }}
        onFinish={async () => {
          setPage(1);
          await fetchData(1, pageSize);
        }}
      >
        <Form.Item name="operator" label="操作人">
          <Input placeholder="请输入操作人" allowClear style={{ width: 180 }} />
        </Form.Item>

        <Form.Item name="module" label="模块">
          <Select
            allowClear
            style={{ width: 180 }}
            options={[
              { value: "用户管理", label: "用户管理" },
              { value: "角色管理", label: "角色管理" },
              { value: "系统设置", label: "系统设置" },
              { value: "文件管理", label: "文件管理" },
            ]}
          />
        </Form.Item>

        <Form.Item name="action" label="操作类型">
          <Select
            allowClear
            style={{ width: 180 }}
            options={[
              { value: "新增", label: "新增" },
              { value: "编辑", label: "编辑" },
              { value: "删除", label: "删除" },
              { value: "登录", label: "登录" },
            ]}
          />
        </Form.Item>

        <Space>
          <Button type="primary" htmlType="submit">
            查询
          </Button>
          <Button
            onClick={async () => {
              form.resetFields();
              setPage(1);
              await fetchData(1, pageSize);
            }}
          >
            重置
          </Button>
        </Space>
      </Form>

      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={list}
        pagination={{
          current: page,
          pageSize,
          total,
          showSizeChanger: true,
          onChange: async (p, ps) => {
            setPage(p);
            setPageSize(ps);
            await fetchData(p, ps);
          },
        }}
      />
    </Card>
  );
}