import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Image,
  Popconfirm,
  Table,
  Tag,
  Upload,
  message,
} from "antd";
import type { ColumnsType } from "antd/es/table";
import type { UploadFile } from "antd/es/upload/interface";
import { UploadOutlined } from "@ant-design/icons";
import {
  queryFiles,
  createFile,
  deleteFile,
  type FileItem,
} from "@/api/mockFiles";

export default function Files() {
  const [loading, setLoading] = useState(false);
  const [list, setList] = useState<FileItem[]>([]);

  async function fetchData() {
    setLoading(true);
    try {
      const res = await queryFiles();
      setList(res);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, []);

  const columns: ColumnsType<FileItem> = [
    {
      title: "文件名",
      dataIndex: "name",
      key: "name",
      width: 220,
    },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      width: 120,
      render: (v) =>
        v === "image" ? <Tag color="blue">图片</Tag> : <Tag>文档</Tag>,
    },
    {
      title: "大小",
      dataIndex: "size",
      key: "size",
      width: 120,
    },
    {
      title: "预览",
      dataIndex: "url",
      key: "url",
      width: 180,
      render: (_, row) =>
        row.type === "image" ? (
          <Image
            src={row.url}
            alt={row.name}
            width={80}
            height={50}
            style={{ objectFit: "cover", borderRadius: 6 }}
          />
        ) : (
          <span style={{ color: "#999" }}>文档不支持预览</span>
        ),
    },
    {
      title: "上传时间",
      dataIndex: "createdAt",
      key: "createdAt",
      width: 220,
      render: (v) => new Date(v).toLocaleString(),
    },
    {
      title: "操作",
      key: "action",
      width: 120,
      render: (_, row) => (
        <Popconfirm
          title="确定删除该文件吗？"
          okText="删除"
          cancelText="取消"
          onConfirm={async () => {
            await deleteFile(row.id);
            message.success("删除成功");
            await fetchData();
          }}
        >
          <Button danger size="small">
            删除
          </Button>
        </Popconfirm>
      ),
    },
  ];

  const handleMockUpload = async (file: UploadFile) => {
    const ext = file.name.split(".").pop()?.toLowerCase();
    const isImage = ["png", "jpg", "jpeg", "gif", "webp"].includes(ext || "");

    const newFile: FileItem = {
      id: String(Date.now()),
      name: file.name,
      type: isImage ? "image" : "document",
      size: file.size ? `${Math.ceil(file.size / 1024)} KB` : "未知",
      url: isImage
        ? "https://via.placeholder.com/120x80.png?text=" + encodeURIComponent(file.name)
        : "#",
      createdAt: new Date().toISOString(),
    };

    await createFile(newFile);
    message.success("上传成功（Mock）");
    await fetchData();

    return false;
  };

  return (
    <Card
      title="文件管理"
      extra={
        <Upload
          showUploadList={false}
          beforeUpload={(file) => {
            handleMockUpload(file as unknown as UploadFile);
            return false;
          }}
        >
          <Button type="primary" icon={<UploadOutlined />}>
            上传文件
          </Button>
        </Upload>
      }
    >
      <Table
        rowKey="id"
        loading={loading}
        columns={columns}
        dataSource={list}
        pagination={false}
      />
    </Card>
  );
}