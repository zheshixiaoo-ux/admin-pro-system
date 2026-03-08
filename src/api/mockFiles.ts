export type FileItem = {
  id: string;
  name: string;
  type: "image" | "document";
  size: string;
  url: string;
  createdAt: string;
};

let DB: FileItem[] = [
  {
    id: "1",
    name: "banner.png",
    type: "image",
    size: "245 KB",
    url: "https://via.placeholder.com/120x80.png?text=banner",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "logo.png",
    type: "image",
    size: "98 KB",
    url: "https://via.placeholder.com/120x80.png?text=logo",
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: "3",
    name: "需求文档.pdf",
    type: "document",
    size: "1.2 MB",
    url: "#",
    createdAt: new Date(Date.now() - 1000 * 60 * 60).toISOString(),
  },
];

function sleep(ms = 250) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function queryFiles() {
  await sleep();
  return [...DB];
}

export async function createFile(file: FileItem) {
  await sleep();
  DB = [file, ...DB];
  return file;
}

export async function deleteFile(id: string) {
  await sleep();
  DB = DB.filter((item) => item.id !== id);
  return true;
}