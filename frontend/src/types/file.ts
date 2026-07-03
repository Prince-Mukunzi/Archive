export interface File {
  id: string;
  name: string;
  rawSize: number;
  formattedSize: string;
  type?: "image" | "video" | "audio" | "document" | "archive" | "other";
  createdAt: string;
  url: string;
  extension: string;
}
