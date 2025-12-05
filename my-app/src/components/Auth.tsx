import { useState } from "react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import axios from "axios";
import { UserType } from "./user_type";

const API_URL = "http://localhost:4000/api/auth";

const Auth = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState("");
  const [sessionToken, setSessionToken] = useState("");
  const [message, setMessage] = useState("");

  const register = async () => {
    try {
      const res = await axios.post(`${API_URL}/register`, { username, email, password });
      setMessage(`Registered! Verification token: ${res.data.verificationToken}`);
    } catch (err: any) {
      setMessage(err.response?.data?.error || "Error registering");
    }
  };

  const verify = async () => {
    try {
      const res = await axios.post(`${API_URL}/verify`, { username, token });
      setMessage(res.data.message);
    } catch (err: any) {
      setMessage(err.response?.data?.error || "Error verifying");
    }
  };

  const login = async () => {
    try {
      const res = await axios.post(`${API_URL}/login`, { username, password });
      setSessionToken(res.data.sessionToken);
      setMessage("Login successful!");
    } catch (err: any) {
      setMessage(err.response?.data?.error || "Login failed");
    }
  };

  const getMe = async () => {
    try {
      const res = await axios.get(`${API_URL}/me`, { params: { sessionToken } });
      setMessage(`Logged in as: ${res.data.username}`);
    } catch (err: any) {
      setMessage(err.response?.data?.error || "Error fetching user");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "0 auto" }}>
      <h2>Register</h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={register}>Register</button>

      <h2>Verify</h2>
      <input placeholder="Verification Token" value={token} onChange={e => setToken(e.target.value)} />
      <button onClick={verify}>Verify</button>

      <h2>Login</h2>
      <button onClick={login}>Login</button>
      <button onClick={getMe}>Get Current User</button>

      <p>{message}</p>
    </div>
  );
};

export default Auth;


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
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="login-email">University Email</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="yourname@ubc.ca"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="login-password">Password</Label>
                  <Input
                    id="login-password"
                    type="password"
                    placeholder="••••••••"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-[#0055B7] hover:bg-[#002145] text-white">
                  Sign In
                </Button>
              </form>
            </TabsContent>

            {/* Signup Form */}
            <TabsContent value="signup">
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="signup-name">Full Name</Label>
                  <Input
                    id="signup-name"
                    type="text"
                    placeholder="Alex Sanders"
                    value={signupName}
                    onChange={(e) => setSignupName(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-email">University Email</Label>
                  <Input
                    id="signup-email"
                    type="email"
                    placeholder="yourname@ubc.ca"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-password">Password</Label>
                  <Input
                    id="signup-password"
                    type="password"
                    placeholder="••••••••"
                    value={signupPassword}
                    onChange={(e) => setSignupPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="signup-confirm">Confirm Password</Label>
                  <Input
                    id="signup-confirm"
                    type="password"
                    placeholder="••••••••"
                    value={signupConfirmPassword}
                    onChange={(e) => setSignupConfirmPassword(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" className="w-full bg-[#0055B7] hover:bg-[#002145] text-white">
                  Create Account
                </Button>
              </form>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
