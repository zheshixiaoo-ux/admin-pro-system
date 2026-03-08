import { Form, Input, Modal, Select, Switch } from "antd";
import type { UserItem } from "@/api/mockUsers";

type Props = {
  open: boolean;
  mode: "create" | "edit";
  initial?: UserItem | null;
  onCancel: () => void;
  onOk: (values: {
    username: string;
    nickname: string;
    role: "admin" | "viewer";
    status: boolean; // Switch boolean
  }) => void;
};

export default function UserModal({ open, mode, initial, onCancel, onOk }: Props) {
  const [form] = Form.useForm();

  const title = mode === "create" ? "新增用户" : "编辑用户";

  return (
    <Modal
      open={open}
      title={title}
      okText="保存"
      cancelText="取消"
      onCancel={onCancel}
      onOk={async () => {
        const values = await form.validateFields();
        onOk(values);
      }}
      destroyOnClose
      afterOpenChange={(v) => {
        if (v) {
          form.setFieldsValue({
            username: initial?.username ?? "",
            nickname: initial?.nickname ?? "",
            role: initial?.role ?? "viewer",
            status: (initial?.status ?? "active") === "active",
          });
        }
      }}
    >
      <Form form={form} layout="vertical" preserve={false}>
        <Form.Item
          label="用户名"
          name="username"
          rules={[
            { required: true, message: "请输入用户名" },
            { min: 2, max: 20, message: "2~20 个字符" },
          ]}
        >
          <Input placeholder="例如：admin" disabled={mode === "edit"} />
        </Form.Item>

        <Form.Item label="昵称" name="nickname" rules={[{ required: true, message: "请输入昵称" }]}>
          <Input placeholder="例如：管理员" />
        </Form.Item>

        <Form.Item label="角色" name="role" rules={[{ required: true }]}>
          <Select
            options={[
              { value: "admin", label: "管理员" },
              { value: "viewer", label: "访客" },
            ]}
          />
        </Form.Item>

        <Form.Item label="状态" name="status" valuePropName="checked">
          <Switch checkedChildren="启用" unCheckedChildren="禁用" />
        </Form.Item>
      </Form>
    </Modal>
  );
}