import { Button, Card, Form, Input } from "antd";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/store/useAuth";

export default function Login() {
  const nav = useNavigate();
  const setAuth = useAuth((s) => s.setAuth);

  const onFinish = async (v: any) => {
    const isAdmin = v.username === "admin";

    setAuth({
      token: "demo-token",
      user: {
        id: "1",
        name: isAdmin ? "管理员" : "访客",
        role: isAdmin ? "admin" : "viewer",
      },
      menus: isAdmin
        ? ["dashboard", "statistics", "users", "roles", "logs", "files", "settings"]
        : ["dashboard"],
      permissions: isAdmin
        ? ["user:add", "user:edit", "user:delete", "role:edit"]
        : [],
    });

    nav("/dashboard", { replace: true });
  };

  return (
    <div style={{ height: "100vh", display: "grid", placeItems: "center" }}>
      <Card title="登录" style={{ width: 360 }}>
        <Form onFinish={onFinish}>
          <Form.Item
            name="username"
            rules={[{ required: true, message: "请输入用户名" }]}
          >
            <Input placeholder="admin / guest" />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: "请输入密码" }]}
          >
            <Input.Password placeholder="随便填" />
          </Form.Item>

          <Button type="primary" htmlType="submit" block>
            登录
          </Button>

          <div style={{ marginTop: 12, fontSize: 12, opacity: 0.7 }}>
            演示账号：admin（全权限） / guest（仅仪表盘）
          </div>
        </Form>
      </Card>
    </div>
  );
}