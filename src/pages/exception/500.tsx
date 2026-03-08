import { Result, Button } from "antd";

export default function Page500() {
  return (
    <Result
      status="500"
      title="500"
      subTitle="服务器异常"
      extra={<Button type="primary" onClick={() => window.location.reload()}>刷新页面</Button>}
    />
  );
}