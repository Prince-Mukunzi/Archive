import { Moon, Sun, Upload } from "lucide-react";
import Button from "./button";
import { useState } from "react";

export default function Header({
  setIsDialogOpen,
}: {
  setIsDialogOpen: (open: boolean) => void;
}) {
  const [isDark, setIsDark] = useState(false);

  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-black text-gray-900 uppercase tracking-tight">
          CD{" "}
          <span className="text-sm font-normal normal-case">Cloud Drive</span>
        </h1>
      </div>
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setIsDark((prev) => !prev)}
          className={`relative w-12 h-12 flex items-center justify-center border-2 border-black 
          bg-white cursor-pointer transition-all duration-200
          shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[3px] hover:translate-y-[3px]`}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Moon size={20} strokeWidth={2.5} />
          ) : (
            <Sun size={20} strokeWidth={2.5} />
          )}
        </button>
        <Button
          Icon={Upload}
          text="Upload File"
          onClick={() => {
            setIsDialogOpen(true);
          }}
        />
      </div>
    </div>
  );
}
