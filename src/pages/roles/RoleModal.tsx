import { Checkbox, Divider, Form, Input, Modal, Typography } from "antd";
import type { RoleItem } from "@/api/mockRoles";
import { ALL_MENUS, ALL_PERMS, type MenuKey, type PermCode } from "@/constants/acl";

type Props = {
  open: boolean;
  role: RoleItem | null;
  onCancel: () => void;
  onOk: (payload: { name: string; menus: MenuKey[]; permissions: PermCode[] }) => void;
};

export default function RoleModal({ open, role, onCancel, onOk }: Props) {
  const [form] = Form.useForm();

  return (
    <Modal
      open={open}
      title={`编辑角色：${role?.name || "-"}`}
      okText="保存"
      cancelText="取消"
      onCancel={onCancel}
      onOk={async () => {
        const v = await form.validateFields();
        onOk(v);
      }}
      destroyOnClose
      afterOpenChange={(v) => {
        if (v && role) {
          form.setFieldsValue({
            name: role.name,
            menus: role.menus,
            permissions: role.permissions,
          });
        }
      }}
    >
      <Form form={form} layout="vertical" preserve={false}>
        <Form.Item label="角色名称" name="name" rules={[{ required: true, message: "请输入角色名称" }]}>
          <Input placeholder="例如：管理员" />
        </Form.Item>

        <Divider style={{ margin: "12px 0" }} />
        <Typography.Text strong>菜单权限</Typography.Text>
        <Form.Item name="menus" rules={[{ required: true, message: "请至少选择一个菜单权限" }]}>
          <Checkbox.Group options={ALL_MENUS.map((m) => ({ label: m.label, value: m.key }))} />
        </Form.Item>

        <Divider style={{ margin: "12px 0" }} />
        <Typography.Text strong>按钮权限</Typography.Text>
        <Form.Item name="permissions">
          <Checkbox.Group options={ALL_PERMS.map((p) => ({ label: p.label, value: p.code }))} />
        </Form.Item>
      </Form>
    </Modal>
  );
}