import { useState } from "react";
import { Input } from "./input";
import Button from "./button";
import { LogIn, UserPlus, Loader2 } from "lucide-react";
import { loginApi, registerApi, setToken, setStoredUser } from "../../lib/api";
import type { AuthUser } from "../../lib/api";

interface FormProps {
  onAuthSuccess: (user: AuthUser) => void;
}

export default function Form({ onAuthSuccess }: FormProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      const result = isRegister
        ? await registerApi(email, password, name || undefined)
        : await loginApi(email, password);

      // Store token and user in localStorage
      setToken(result.token);
      setStoredUser(result.user);

      // Notify parent component
      onAuthSuccess(result.user);
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col w-full md:w-1/2 lg:w-1/3 mx-auto items-center justify-center border-2 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] p-8 bg-white transition-all duration-300"
      >
        <div className="flex flex-col gap-4 w-full">
          <div>
            <h2 className="text-5xl font-bold">
              {isRegister ? "Sign up" : "Sign in"}
            </h2>
            <p className="text-gray-500 mt-2 text-sm">
              {isRegister
                ? "Create an account to start archiving files."
                : "Welcome back to CD Cloud Drive."}
            </p>
          </div>

          {error && (
            <div className="border-2 border-red-400 bg-red-50 text-red-700 px-4 py-3 text-sm font-medium">
              {error}
            </div>
          )}

          {isRegister && (
            <div>
              <label
                htmlFor="name"
                className="text-sm font-semibold text-gray-500 mb-2"
              >
                Name
              </label>
              <Input
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="text-sm font-semibold text-gray-500 mb-2"
            >
              Email
            </label>
            <Input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-sm font-semibold text-gray-500 mb-2"
            >
              Password
            </label>
            <Input
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex flex-col w-full items-center">
            <Button
              text={
                isLoading
                  ? isRegister
                    ? "Creating account..."
                    : "Signing in..."
                  : isRegister
                    ? "Create Account"
                    : "Login"
              }
              onClick={() => {}}
              Icon={isLoading ? Loader2 : isRegister ? UserPlus : LogIn}
              disabled={isLoading || !email || !password}
              className="w-full bg-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all duration-300"
            />
          </div>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError(null);
              }}
              className="text-sm text-gray-500 hover:text-black underline underline-offset-4 transition-colors duration-300 cursor-pointer"
            >
              {isRegister
                ? "Already have an account? Sign in"
                : "Don't have an account? Sign up"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
