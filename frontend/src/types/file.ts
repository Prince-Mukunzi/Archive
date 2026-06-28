export interface File {
  id: string;
  name: string;
  size: string;
  type?: "image" | "video" | "audio" | "document" | "archive" | "other";
  createdAt: string;
  url: string;
  extension: string;
}
