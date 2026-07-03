import {
  Calendar,
  Download,
  Eye,
  HardDrive,
  MoreVertical,
  Trash,
} from "lucide-react";
import type { File } from "../../types/file";
import { useEffect, useRef, useState } from "react";

type fileProps = {
  file: File;
  onDelete?: (id: string) => void;
  onPreview?: (file: File) => void;
  onDownload?: (id: string) => void;
};

export default function FileCard({
  file,
  onPreview,
  onDelete,
  onDownload,
}: fileProps) {
  const [isMoreOpen, setIsMoreOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className="group relative cursor-pointer bg-white border-2 border-black flex flex-col 
      shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] 
      transition-all duration-200"
    >
      <div className="relative flex aspect-video overflow-hidden border-b-2 border-black">
        <img
          src={file.url}
          alt={file.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute flex justify-center items-center inset-0 bg-white/30 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center space-x-4">
            <span
              className="p-2 bg-white border-2 border-black cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
              hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150"
              onClick={() => onPreview?.(file)}
            >
              <Eye strokeWidth={2} size={18} />
            </span>
            <span
              className="p-2 bg-white border-2 border-black cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] 
              hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all duration-150"
            >
              <Download strokeWidth={2} size={18} />
            </span>
          </div>
        </div>
        <div className="absolute top-2 left-2 bg-yellow-300 border-2 border-black px-2 py-0.5">
          <span className="text-xs font-black tracking-wide">
            {file.extension.toUpperCase()}
          </span>
        </div>
      </div>
      <div className="flex p-4 justify-between items-center">
        <span className="text-sm font-bold truncate">{file.name}</span>
        <MoreVertical
          className="relative w-5 h-5 cursor-pointer shrink-0"
          strokeWidth={2.5}
          onClick={() => {
            setIsMoreOpen((prev) => !prev);
          }}
        />
        {isMoreOpen && (
          <div
            ref={menuRef}
            className="absolute w-52 -bottom-28 -right-36 border-2 border-black bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
          >
            <span className="block px-3 py-2 text-xs font-bold uppercase tracking-wider border-b-2 border-black bg-gray-100">
              More Options
            </span>

            <div className="flex flex-col">
              <button className="flex w-full items-center gap-2 px-4 py-2.5 cursor-pointer font-semibold text-sm hover:bg-yellow-100 transition-colors border-b border-gray-200">
                <Eye size={16} strokeWidth={2} />
                Preview
              </button>

              <button
                className="flex w-full items-center gap-2 px-4 py-2.5 cursor-pointer font-semibold text-sm hover:bg-yellow-100 transition-colors border-b border-gray-200"
                onClick={() => onDownload?.(file.id)}
              >
                <Download size={16} strokeWidth={2} />
                Download
              </button>

              <button
                className="flex w-full items-center gap-2 px-4 py-2.5 cursor-pointer font-bold text-sm text-red-600 hover:bg-red-100 transition-colors"
                onClick={() => onDelete?.(file.id)}
              >
                <Trash size={16} strokeWidth={2} />
                Delete
              </button>
            </div>
          </div>
        )}
      </div>
      <div className="border-t-2 border-black px-4 py-3 text-xs font-semibold flex justify-between bg-gray-50">
        <div className="flex items-center space-x-1.5">
          <HardDrive strokeWidth={2} size={14} />
          <span>{file.formattedSize}</span>
        </div>
        <div className="flex items-center space-x-1.5">
          <Calendar strokeWidth={2} size={14} />
          <span>{file.createdAt}</span>
        </div>
      </div>
    </div>
  );
}
