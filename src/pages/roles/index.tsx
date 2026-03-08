import { Button, Card, Space, Table, Tag, message } from "antd";
import type { ColumnsType } from "antd/es/table";
import { useEffect, useState } from "react";
import RoleModal from "@/pages/roles/RoleModal";
import { queryRoles, updateRole, type RoleItem, type RoleKey } from "@/api/mockRoles";
import Perm from "@/components/Perm";
import { useAuth } from "@/store/useAuth";

export default function Roles() {
  const auth = useAuth();
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<RoleItem[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<RoleItem | null>(null);

  async function fetchData() {
    setLoading(true);
    try {
      const res = await queryRoles();
      setList(res);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const columns: ColumnsType<RoleItem> = [
    {
      title: "角色",
      dataIndex: "name",
      key: "name",
      render: (v, row) => (
        <Space>
          <span>{v}</span>
          <Tag>{row.id}</Tag>
          {auth.user?.role === row.id && <Tag color="green">当前登录</Tag>}
        </Space>
      ),
    },
    {
      title: "菜单权限",
      dataIndex: "menus",
      key: "menus",
      render: (menus: string[]) => <span>{menus.join(", ")}</span>,
    },
    {
      title: "按钮权限",
      dataIndex: "permissions",
      key: "permissions",
      render: (ps: string[]) => (ps.length ? ps.join(", ") : <span style={{ opacity: 0.6 }}>无</span>),
    },
    {
      title: "更新时间",
      dataIndex: "updatedAt",
      key: "updatedAt",
      width: 220,
      render: (v) => new Date(v).toLocaleString(),
    },
    {
      title: "操作",
      key: "actions",
      width: 260,
      render: (_, row) => (
        <Space>
          <Perm code="role:edit">
            <Button
              size="small"
              onClick={() => {
                setEditing(row);
                setOpen(true);
              }}
            >
              编辑权限
            </Button>
          </Perm>

          <Button
            size="small"
            onClick={() => {
              auth.setAuth({
                menus: row.menus,
                permissions: row.permissions,
                user: auth.user ? { ...auth.user, role: row.id } : null,
              });
              message.success(`已将【${row.name}】权限应用到当前登录用户`);
            }}
          >
            应用到当前用户
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <Card
      title="角色管理"
      extra={<span style={{ opacity: 0.7 }}>提示：点“应用到当前用户”可实时看到菜单/按钮变化</span>}
    >
      <Table rowKey="id" loading={loading} columns={columns} dataSource={list} pagination={false} />

      <RoleModal
        open={open}
        role={editing}
        onCancel={() => setOpen(false)}
        onOk={async (payload) => {
          if (!editing) return;
          const updated = await updateRole(editing.id as RoleKey, payload);
          message.success("保存成功");

          if (auth.user?.role === updated.id) {
            auth.setAuth({ menus: updated.menus, permissions: updated.permissions });
            message.info("当前登录用户权限已同步更新");
          }

          setOpen(false);
          await fetchData();
        }}
      />
    </Card>
  );
}