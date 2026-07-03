import {
  CheckCircle,
  Loader,
  Trash,
  Upload,
  UploadCloud,
  X,
} from "lucide-react";
import Button from "./button";
import { useState } from "react";

export function Dialog({
  className,
  setIsDialogOpen,
  onSubmit,
}: {
  className?: string;
  setIsDialogOpen: (open: boolean) => void;
  onSubmit: (file: File) => Promise<boolean>;
}) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  return (
    <div
      className={`fixed inset-0 bg-white/50 flex items-center justify-center backdrop-blur-lg ${className}`}
    >
      <div className="bg-white p-6 flex flex-col space-y-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all duration-200 w-full sm:w-124">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-medium">Upload File</h1>
          <X
            size={20}
            className="cursor-pointer"
            onClick={() => setIsDialogOpen(false)}
          />
        </div>
        <label
          htmlFor="file-input"
          className="p-12 border-2 border-dashed border-gray-200 rounded-xl flex flex-col items-center cursor-pointer justify-center gap-4 hover:border-blue-200 hover:bg-blue-100/30"
        >
          <input
            type="file"
            id="file-input"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setSelectedFile(file);
                setIsCompleted(false);
              }
            }}
          />
          <UploadCloud size={48} strokeWidth={1} />
          <p className="font-medium">Choose a file or Drag & drop it here</p>
          <p className="text-gray-400 text-sm">
            Supported formats: JPEG, PNG, MP4
          </p>
        </label>
        {selectedFile && (
          <div className="flex flex-col gap-2 p-4 bg-gray-100 border-2 rounded-xl border-gray-200">
            <div className="flex justify-between">
              <span className="text-sm font-medium">{selectedFile?.name}</span>
              <span className="text-sm font-medium"></span>
              <button
                onClick={() => {
                  setSelectedFile(null);
                  setIsCompleted(false);
                }}
              >
                <Trash className="text-red-400 cursor-pointer" size={20} />
              </button>
            </div>
            <div className="flex gap-4">
              <span className="text-sm font-medium">
                {selectedFile.size > 1024 * 1024
                  ? `${(selectedFile.size / (1024 * 1024)).toFixed(1)} MB`
                  : `${(selectedFile.size / 1024).toFixed(1)} KB`}
              </span>
              {(isUploading || isCompleted) && (
                <span className="text-sm font-medium">
                  {isUploading ? (
                    <div className="flex items-center gap-2">
                      <Loader
                        size={16}
                        className="animate-spin text-gray-500"
                      />
                      <p> Uploading...</p>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2">
                      <CheckCircle size={16} className="text-green-500" />
                      <p>Completed</p>
                    </div>
                  )}
                </span>
              )}
            </div>
          </div>
        )}
        <Button
          text={
            isUploading
              ? "Uploading..."
              : isCompleted
                ? "Uploaded!"
                : "Upload File"
          }
          Icon={Upload}
          disabled={!selectedFile || isUploading}
          onClick={async () => {
            if (selectedFile) {
              setIsUploading(true);
              const success = await onSubmit(selectedFile);
              setIsUploading(false);
              if (success) {
                setIsCompleted(true);
                setTimeout(() => {
                  setIsDialogOpen(false);
                }, 1000);
              }
            }
          }}
        />
      </div>
    </div>
  );
}
