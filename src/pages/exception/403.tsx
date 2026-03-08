import { Result, Button } from "antd";
import { useNavigate } from "react-router-dom";

export default function Page403() {
  const nav = useNavigate();
  return (
    <Result
      status="403"
      title="403"
      subTitle="抱歉，你没有权限访问该页面"
      extra={
        <Button type="primary" onClick={() => nav("/")}>
          返回首页
        </Button>
      }
    />
  );
}