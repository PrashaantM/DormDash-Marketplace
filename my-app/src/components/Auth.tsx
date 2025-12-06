import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import axios from "axios";
import type { UserType } from "../backend/types/user_type";



const API_URL = "http://localhost:4000/api/auth";

interface AuthProps {
  onLogin?: (username: string, email: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [sessionToken, setSessionToken] = useState("");
  const [message, setMessage] = useState("");

    // ---- DUMMY LOGIN (no backend) ----
  const dummyLogin = () => {
    const dummyUsername = "DummyUser";
    const dummyEmail = "dummy@ubc.ca";

    setMessage("Logged in as dummy user (no backend auth).");
    if (onLogin) {
      onLogin(dummyUsername, dummyEmail);
    }
  };


  // ---- REGISTER ----
  const register = async () => {
    try {
      const res = await axios.post<{ verificationToken: string }>(
        `${API_URL}/register`,
        { username, email, password }
      );
      setMessage(`Registered! Verification token: ${res.data.verificationToken}`);
    } catch (err: any) {
      setMessage(err.response?.data?.detail || "Error registering");
    }
  };

  // ---- VERIFY EMAIL ----
  const verify = async () => {
    try {
      const res = await axios.post<{ message: string }>(
        `${API_URL}/verify`,
        { username, token }
      );
      setMessage(res.data.message);
    } catch (err: any) {
      setMessage(err.response?.data?.detail || "Error verifying");
    }
  };

  // ---- LOGIN ----
  const login = async () => {
    try {
      const res = await axios.post<{ sessionToken: string; username: string; email: string }>(
        `${API_URL}/login`,
        { username, password }
      );
      setSessionToken(res.data.sessionToken);
      setMessage("Login successful!");
      if (onLogin) onLogin(res.data.username, res.data.email);
    } catch (err: any) {
      setMessage(err.response?.data?.detail || "Login failed");
    }
  };

  // ---- GET CURRENT USER ----
  const getMe = async () => {
    try {
      const res = await axios.get<UserType>(`${API_URL}/me`, { params: { sessionToken } });
      setMessage(`Logged in as: ${res.data.username}`);
    } catch (err: any) {
      setMessage(err.response?.data?.detail || "Error fetching user");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#002145] via-[#0055B7] to-[#002145] flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8 items-center">
        {/* Left Side - Branding */}
        <div className="text-white space-y-6">
          <h1 className="text-white tracking-tight">DormDash</h1>
          <p className="text-xl text-blue-100">Your Campus Marketplace</p>
        </div>

        {/* Right Side - Auth Forms */}
        <Card className="p-8 border-0 shadow-2xl">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="signup">Sign Up</TabsTrigger>
            </TabsList>

            {/* Login Form */}
            <TabsContent value="login">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-username">Username</Label>
                  <Input
                    id="login-username"
                    type="text"
                    placeholder="Your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <Button onClick={login} className="w-full bg-[#0055B7] hover:bg-[#002145] text-white">
                  Login
                </Button>
                <Button onClick={getMe} className="w-full bg-gray-600 hover:bg-gray-700 text-white">
                  Get Current User
                </Button>
                    <Button
      type="button"
      onClick={dummyLogin}
      className="w-full bg-green-600 hover:bg-green-700 text-white"
    >
      Dummy Login (Skip Auth)
    </Button>

              </div>
            </TabsContent>

            {/* Signup Form */}
            <TabsContent value="signup">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-username">Username</Label>
                  <Input
                    id="signup-username"
                    type="text"
                    placeholder="Your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="yourname@ubc.ca"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-token">Verification Token</Label>
                  <Input
                    id="signup-token"
                    type="text"
                    placeholder="Verification token (after registration)"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                  />
                </div>
                <Button onClick={register} className="w-full bg-[#0055B7] hover:bg-[#002145] text-white">
                  Register
                </Button>
                <Button onClick={verify} className="w-full bg-gray-600 hover:bg-gray-700 text-white">
                  Verify Email
                </Button>
              </div>
            </TabsContent>
          </Tabs>
          <p className="mt-4 text-red-400">{message}</p>
        </Card>
      </div>
    </div>
  );
};

export default Auth;
