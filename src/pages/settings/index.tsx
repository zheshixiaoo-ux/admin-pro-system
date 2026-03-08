import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Form,
  Image,
  Input,
  Space,
  Switch,
  Upload,
  message,
} from "antd";
import { UploadOutlined } from "@ant-design/icons";
import type { UploadFile } from "antd/es/upload/interface";
import {
  getSettings,
  saveSettings,
  type SettingItem,
} from "@/api/mockSettings";

export default function Settings() {
  const [form] = Form.useForm<SettingItem>();
  const [loading, setLoading] = useState(false);
  const [logoUrl, setLogoUrl] = useState("");

  async function fetchData() {
    setLoading(true);
    try {
      const res = await getSettings();
      form.setFieldsValue(res);
      setLogoUrl(res.logoUrl);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const handleUploadLogo = async (file: UploadFile) => {
    const mockUrl =
      "https://via.placeholder.com/120x120.png?text=" +
      encodeURIComponent(file.name);

    setLogoUrl(mockUrl);
    form.setFieldValue("logoUrl", mockUrl);
    message.success("Logo 上传成功（Mock）");
    return false;
  };

  return (
    <Card title="系统设置" loading={loading}>
      <Form
        form={form}
        layout="vertical"
        onFinish={async (values) => {
          await saveSettings(values as SettingItem);
          message.success("保存成功");
        }}
      >
        <Form.Item
          label="网站名称"
          name="siteName"
          rules={[{ required: true, message: "请输入网站名称" }]}
        >
          <Input placeholder="请输入网站名称" />
        </Form.Item>

        <Form.Item
          label="网站描述"
          name="siteDescription"
          rules={[{ required: true, message: "请输入网站描述" }]}
        >
          <Input.TextArea rows={4} placeholder="请输入网站描述" />
        </Form.Item>

        <Form.Item
          label="管理员邮箱"
          name="adminEmail"
          rules={[
            { required: true, message: "请输入管理员邮箱" },
            { type: "email", message: "邮箱格式不正确" },
          ]}
        >
          <Input placeholder="请输入管理员邮箱" />
        </Form.Item>

        <Form.Item
          label="联系电话"
          name="contactPhone"
          rules={[{ required: true, message: "请输入联系电话" }]}
        >
          <Input placeholder="请输入联系电话" />
        </Form.Item>

        <Form.Item label="系统 Logo" name="logoUrl">
          <Space direction="vertical">
            {logoUrl ? (
              <Image
                src={logoUrl}
                alt="logo"
                width={120}
                height={120}
                style={{ objectFit: "cover", borderRadius: 8 }}
              />
            ) : null}

            <Upload
              showUploadList={false}
              beforeUpload={(file) => {
                handleUploadLogo(file as unknown as UploadFile);
                return false;
              }}
            >
              <Button icon={<UploadOutlined />}>上传 Logo</Button>
            </Upload>
          </Space>
        </Form.Item>

        <Form.Item
          label="开启注册"
          name="enableRegister"
          valuePropName="checked"
        >
          <Switch checkedChildren="开启" unCheckedChildren="关闭" />
        </Form.Item>

        <Form.Item
          label="开启通知"
          name="enableNotice"
          valuePropName="checked"
        >
          <Switch checkedChildren="开启" unCheckedChildren="关闭" />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit">
            保存设置
          </Button>
        </Form.Item>
      </Form>
    </Card>
  );
}