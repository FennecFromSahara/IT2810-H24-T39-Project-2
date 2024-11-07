import { CardContent, CardHeader, Card, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLocation } from 'react-router-dom';
import { useState, useEffect } from "react";
import useIMDBStore from "../lib/store/IMDBStore";


import * as React from "react";
import { useUser } from "@/hooks/useUser";

export default function LoginPage() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");

  const [isLogin, setIsLogin] = useState(true);
  const location = useLocation();

  const { setUserInfo: {
    setToken,
    setUsername: setStoreUsername,
  } } = useIMDBStore();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setIsLogin(params.get("t") !== "signup");
  }, [location]);

  const { createUser, validateUser } = useUser();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      username,
      password,
    };

    try {
      const res = await createUser({ variables: data });
      if (res.data?.createUser) {
        setToken(res.data.createUser.password);
        setStoreUsername(res.data.createUser.username);

        window.location.href = "/";
      }


    } catch (error: unknown) {
      setError((error as Error).message);
    }

  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      username,
      password,
    };

    try {
      const res = await validateUser({ variables: data });

      if (res.error) {
        setError(res.error.message);
        return;
      }
      if (res.data?.validateUser) {
        setToken(res.data.validateUser.password);
        setStoreUsername(res.data.validateUser.username);

        window.location.href = "/";
      }
    } catch (error: unknown) {
      setError((error as Error).message);
    }
  }



  return (
    <div className="flex items-center justify-center mt-20">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>{isLogin ? "Sign in" : "Create account"}</CardTitle>
          <CardDescription>{isLogin ? "Sign with username and password." : "Create account with a username and optionally a password."}</CardDescription>
        </CardHeader>
        {error ?
          <div className="px-5 pb-5" >
            <div className="bg-red-100 border p-5 border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          </div>
          : null
        }
        <form onSubmit={isLogin ? handleLogin : handleSignup}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder={isLogin ? "Enter your username" : "Enter username"}
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder={isLogin ? "Enter your password" : "Enter password (Optional)"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}

              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" className="w-full bg-gray-900">{isLogin ? "Sign in" : "Create account"}</Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}