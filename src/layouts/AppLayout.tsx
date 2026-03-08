import { Layout, Menu, Input, Breadcrumb, Space, Switch } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/store/useAuth";
import { ALL_MENUS } from "@/constants/acl";
import { getBreadcrumb, routeTitleMap } from "@/utils/nav";
import { getThemeMode, setThemeMode } from "@/utils/theme";

const { Sider, Header, Content } = Layout;

export default function AppLayout() {
  const nav = useNavigate();
  const loc = useLocation();
  const { user, menus, logout } = useAuth();
  const [darkMode, setDarkMode] = useState(getThemeMode() === "dark");

  const menuItems = ALL_MENUS
    .filter((m) => menus.includes(m.key))
    .map((m) => ({
      key: m.path,
      label: m.label,
    }));

  const breadcrumbItems = useMemo(() => {
    return getBreadcrumb(loc.pathname);
  }, [loc.pathname]);

  const onSearch = (value: string) => {
    const keyword = value.trim().toLowerCase();
    if (!keyword) return;

    const byPath = Object.keys(routeTitleMap).find((path) =>
      path.toLowerCase().includes(keyword)
    );
    if (byPath) {
      nav(byPath);
      return;
    }

    const byTitle = Object.entries(routeTitleMap).find(([, title]) =>
      title.includes(value.trim())
    );
    if (byTitle) {
      nav(byTitle[0]);
    }
  };

    const handleLogout = () => {
      logout();
      nav("/login", { replace: true });
  };

  useEffect(() => {
    setThemeMode(darkMode ? "dark" : "light");
  }, [darkMode]);

  return (
    <Layout style={{ minHeight: "100vh" }} className="app-theme">
      <Sider>
        <div
          style={{
            height: 56,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            paddingLeft: 16,
            fontSize: 18,
            fontWeight: 600,
          }}
        >
          管理员专业版
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[loc.pathname]}
          items={menuItems}
          onClick={(e) => nav(e.key)}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingInline: 24,
          }}
        >
          <Space size={16}>
            <Breadcrumb
              items={breadcrumbItems.map((item) => ({
                title: item,
              }))}
            />

            <Input.Search
              allowClear
              placeholder="搜索：仪表盘 / 用户管理 / 角色管理"
              onSearch={onSearch}
              style={{ width: 320 }}
            />
          </Space>

          <Space size={16}>
            <Space>
              <span>暗黑模式</span>
              <Switch
                checked={darkMode}
                onChange={(checked) => setDarkMode(checked)}
              />
            </Space>

            <span>欢迎：{user?.name || "-"}</span>
            <a onClick={handleLogout}>退出登录</a>
          </Space>
        </Header>

        <Content style={{ padding: 24 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}