import {
  CloudUpload,
  FileStack,
  HardDrive,
  Loader2,
  Search,
  TrendingUp,
  Upload,
} from "lucide-react";
import Header from "./components/ui/header";
import { StatsCard } from "./components/ui/stats-card";
import { CategoryFilter } from "./components/ui/category-filter";
import { useEffect, useState } from "react";
import type { File as storedFile } from "./types/file";
import FileCard from "./components/ui/file-card";
import Button from "./components/ui/button";
import { Dialog } from "./components/ui/dialog";
import Form from "./components/ui/form";
import {
  authFetch,
  getToken,
  getStoredUser,
  logout as logoutApi,
} from "./lib/api";
import type { AuthUser } from "./lib/api";

function App() {
  const CATEGORIES = [
    { value: "all", label: "All Files" },
    { value: "image", label: "Images" },
    { value: "document", label: "Documents" },
    { value: "video", label: "Videos" },
    { value: "audio", label: "Audio" },
    { value: "archive", label: "Archives" },
  ];
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const [loading, setLoading] = useState<boolean>(false);
  const [files, setFiles] = useState<storedFile[]>([]);
  const [file, setFile] = useState<storedFile | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);

  // ──────────────────── Authentication State ────────────────────────
  const [user, setUser] = useState<AuthUser | null>(() => getStoredUser());
  const isAuthenticated = !!user && !!getToken();

  const handleAuthSuccess = (authUser: AuthUser) => {
    setUser(authUser);
  };

  const handleLogout = () => {
    logoutApi();
    setUser(null);
    setFiles([]);
  };

  // ──────────────────── File Operations ─────────────────────────────

  const fetchFiles = async () => {
    try {
      setLoading(true);
      const response = await authFetch("/files");
      if (response.ok) {
        const data = await response.json();
        const formatted = data.map((file: any) => {
          let sizeStr = `${file.size} B`;
          if (file.size > 1024 * 1024)
            sizeStr = `${(file.size / (1024 * 1024)).toFixed(1)} MB`;
          else if (file.size > 1024)
            sizeStr = `${(file.size / 1024).toFixed(1)} KB`;

          // Format type category
          let type: storedFile["type"] = "other";
          const mime = file.mimeType.toLowerCase();
          if (mime.startsWith("image/")) type = "image";
          else if (mime.startsWith("video/")) type = "video";
          else if (mime.startsWith("audio/")) type = "audio";
          else if (
            mime.includes("pdf") ||
            mime.includes("text") ||
            mime.includes("word") ||
            mime.includes("excel")
          )
            type = "document";
          else if (
            mime.includes("zip") ||
            mime.includes("tar") ||
            mime.includes("rar")
          )
            type = "archive";
          const extension = file.name.split(".").pop()?.toUpperCase() || "BIN";

          return {
            id: file.id,
            name: file.name,
            type,
            formattedSize: sizeStr,
            rawSize: file.size,
            createdAt: new Date(file.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "2-digit",
              year: "numeric",
            }),
            url: file.url,
            extension,
          };
        });
        setFiles(formatted);
      }
    } catch (error) {
      console.error("Failed to fetch files:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchFiles();
    }
  }, [isAuthenticated]);

  const handlePreview = async (id: string): Promise<boolean> => {
    try {
      const response = await authFetch(`/files/${id}`);
      if (response.ok) {
        const data = await response.json();
        setFile(data);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to preview file:", error);
      return false;
    }
  };

  const handleFileUpload = async (file: File): Promise<boolean> => {
    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await authFetch("/files", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        await fetchFiles();
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to upload file:", error);
      return false;
    }
  };

  const handleFileDelete = async (id: string): Promise<boolean> => {
    try {
      const response = await authFetch(`/files/${id}`, {
        method: "DELETE",
      });
      if (response.ok) {
        await fetchFiles();
        return true;
      }
      return false;
    } catch (error) {
      console.error("Failed to delete file:", error);
      return false;
    }
  };

  const filteredFiles = files.filter((file) => {
    const matchesSearch = file.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || file.type === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const spaceUsed = (): string => {
    const totalSize = files.reduce((sum, file) => sum + file.rawSize, 0);
    if (totalSize > 1024 * 1024) {
      return `${(totalSize / (1024 * 1024)).toFixed(1)} MB`;
    }

    if (totalSize > 1024) {
      return `${(totalSize / 1024).toFixed(1)} KB`;
    }

    return `${totalSize} B`;
  };

  // ──────────────────── Not Authenticated → Show Login ──────────────
  if (!isAuthenticated) {
    return <Form onAuthSuccess={handleAuthSuccess} />;
  }

  // ──────────────────── Authenticated → Show Dashboard ──────────────
  return (
    <div className="p-8 max-w-7xl mx-auto">
      <Header
        setIsDialogOpen={setIsDialogOpen}
        onLogout={handleLogout}
        userName={user?.name || user?.email}
      />
      <section className="w-full mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatsCard
          title="Total files"
          subtitle={files.length}
          description="stored"
          accentColor="bg-yellow-400"
          Icon={FileStack}
        />
        <StatsCard
          title="Storage used"
          subtitle={spaceUsed()}
          description="of 10 GB"
          accentColor="bg-sky-400"
          Icon={HardDrive}
        />
        <StatsCard
          title="Recent uploads"
          subtitle={12}
          description="this week"
          accentColor="bg-emerald-400"
          Icon={TrendingUp}
        />
      </section>
      <section className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 justify-between items-center">
        <div className="col-span-2 flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <CategoryFilter
              key={category.value}
              text={category.label}
              onClick={() => setSelectedCategory(category.value)}
              className={`${selectedCategory === category.value ? "bg-gray-300 text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]" : "bg-gray-100 text-gray-900"}`}
            />
          ))}
        </div>
        <div className="relative w-full flex space-x-2 items-center">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search files..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border-2 border-black py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 transition-colors duration-300"
          />
        </div>
      </section>
      <section className="w-full mx-auto mt-8 p-12 border-2 border-black bg-white gap-4">
        {loading ? (
          <div className="flex space-x-2 items-center justify-center">
            <Loader2 className="animate-spin" strokeWidth={2.5} />
            <span className="font-bold">Fetching files...</span>
          </div>
        ) : filteredFiles.length === 0 ? (
          <div className="flex flex-col space-y-4 items-center justify-center">
            <CloudUpload size={40} strokeWidth={2} />

            <span className="font-bold text-lg">No files found</span>
            <span className="text-sm font-medium w-fit md:w-96 text-center text-gray-600">
              Upload your first image, video, PDF, or document archive to get
              started.
            </span>
            <Button
              Icon={Upload}
              text="Upload File"
              onClick={() => setIsDialogOpen(true)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredFiles.map((file) => (
              <FileCard
                key={file.id}
                file={file}
                onDelete={(id: string) => handleFileDelete(id)}
                // onPreview={(id: string) => handlePreview(id)}
              />
            ))}
          </div>
        )}
      </section>
      {isDialogOpen && (
        <Dialog onSubmit={handleFileUpload} setIsDialogOpen={setIsDialogOpen} />
      )}
    </div>
  );
}

export default App;
