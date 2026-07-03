import { LogOut, Upload } from "lucide-react";
import Button from "./button";

interface HeaderProps {
  setIsDialogOpen: (open: boolean) => void;
  onLogout: () => void;
  userName?: string | null;
}

export default function Header({
  setIsDialogOpen,
  onLogout,
  userName,
}: HeaderProps) {
  return (
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-5xl font-black text-gray-900 uppercase tracking-tight">
          CD{" "}
          <span className="hidden lg:inline text-lg font-normal normal-case">
            Cloud Drive
          </span>
        </h1>
        {userName && (
          <p className="text-sm text-gray-500 mt-1">
            Welcome, <span className="font-semibold text-gray-700">{userName}</span>
          </p>
        )}
      </div>
      <div className="flex items-center space-x-3">
        <Button
          Icon={Upload}
          text="Upload File"
          onClick={() => {
            setIsDialogOpen(true);
          }}
        />
        <Button
          Icon={LogOut}
          text="Logout"
          onClick={onLogout}
          className="text-red-500 border-red-500 shadow-[4px_4px_0px_0px_rgba(255,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]"
        />
      </div>
    </div>
  );
}
