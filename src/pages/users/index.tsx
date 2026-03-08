import { Button, Card, Form, Input, Popconfirm, Select, Space, Table, Tag, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import Perm from "@/components/Perm";
import UserModal from "@/pages/users/UserModal";
import { createUser, deleteUser, queryUsers, updateUser } from "@/api/user";
import type { UserItem } from "@/api/mockUsers";

type QueryState = {
  keyword: string;
  role: "" | "admin" | "viewer";
  status: "" | "active" | "disabled";
};

export default function Users() {
  const [form] = Form.useForm<QueryState>();

  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<UserItem[]>([]);
  const [total, setTotal] = useState(0);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [editing, setEditing] = useState<UserItem | null>(null);

  async function fetchData(nextPage = page, nextPageSize = pageSize) {
    setLoading(true);
    try {
      const values = form.getFieldsValue();
      const res: any = await queryUsers({
        page: nextPage,
        pageSize: nextPageSize,
        keyword: values.keyword || "",
        role: values.role || "",
        status: values.status || "",
      });
      setList(res.list);
      setTotal(res.total);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    form.setFieldsValue({ keyword: "", role: "", status: "" });
    fetchData(1, pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const columns: ColumnsType<UserItem> = [
    { title: "用户名", dataIndex: "username", key: "username", width: 140 },
    { title: "昵称", dataIndex: "nickname", key: "nickname", width: 160 },
    {
      title: "角色",
      dataIndex: "role",
      key: "role",
      width: 120,
      render: (v) => (v === "admin" ? <Tag>admin</Tag> : <Tag>viewer</Tag>),
    },
    {
      title: "状态",
      dataIndex: "status",
      key: "status",
      width: 120,
      render: (v) => (v === "active" ? <Tag color="green">启用</Tag> : <Tag color="red">禁用</Tag>),
    },
    {
      title: "创建时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 220,
      render: (v) => new Date(v).toLocaleString(),
    },
    {
      title: "操作",
      key: "actions",
      width: 220,
      render: (_, row) => (
        <Space>
          <Perm code="user:edit">
            <Button
              size="small"
              onClick={() => {
                setModalMode("edit");
                setEditing(row);
                setModalOpen(true);
              }}
            >
              编辑
            </Button>
          </Perm>

          <Perm code="user:delete">
            <Popconfirm
              title="确认删除该用户？"
              okText="删除"
              cancelText="取消"
              onConfirm={async () => {
                await deleteUser(row.id);
                message.success("删除成功");
                const nextTotal = total - 1;
                const maxPage = Math.max(1, Math.ceil(nextTotal / pageSize));
                const nextPage = Math.min(page, maxPage);
                setPage(nextPage);
                await fetchData(nextPage, pageSize);
              }}
            >
              <Button danger size="small">
                删除
              </Button>
            </Popconfirm>
          </Perm>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="用户管理"
      extra={
        <Perm code="user:add">
          <Button
            type="primary"
            onClick={() => {
              setModalMode("create");
              setEditing(null);
              setModalOpen(true);
            }}
          >
            新增用户
          </Button>
        </Perm>
      }
    >
      <Form
        form={form}
        layout="inline"
        style={{ marginBottom: 16, rowGap: 12 }}
        onFinish={async () => {
          setPage(1);
          await fetchData(1, pageSize);
        }}
      >
        <Form.Item name="keyword" label="搜索">
          <Input placeholder="用户名/昵称" allowClear style={{ width: 220 }} />
        </Form.Item>

        <Form.Item name="role" label="角色">
          <Select
            allowClear
            style={{ width: 160 }}
            options={[
              { value: "admin", label: "admin" },
              { value: "viewer", label: "viewer" },
            ]}
          />
        </Form.Item>

        <Form.Item name="status" label="状态">
          <Select
            allowClear
            style={{ width: 160 }}
            options={[
              { value: "active", label: "启用" },
              { value: "disabled", label: "禁用" },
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

      <UserModal
        open={modalOpen}
        mode={modalMode}
        initial={editing}
        onCancel={() => setModalOpen(false)}
        onOk={async (values) => {
          const payload = {
            username: values.username,
            nickname: values.nickname,
            role: values.role,
            status: values.status ? "active" : "disabled",
          } as const;

          if (modalMode === "create") {
            await createUser(payload);
            message.success("新增成功");
            setModalOpen(false);
            setPage(1);
            await fetchData(1, pageSize);
          } else if (editing) {
            await updateUser(editing.id, payload);
            message.success("保存成功");
            setModalOpen(false);
            await fetchData(page, pageSize);
          }
        }}
      />
    </Card>
  );
}