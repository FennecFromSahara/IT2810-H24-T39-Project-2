import {
  CardContent,
  CardHeader,
  Card,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import useIMDBStore from "../lib/store/IMDBStore";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";

import { useUser } from "@/hooks/useUser";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

export default function LoginPage() {
  const formSchema = z.object({
    username: z
      .string()
      .min(1, {
        message: "Username must be at least 1 character.",
      })
      .max(20, {
        message: "Username must be at most 20 characters.",
      })
      .regex(/^\S*$/, {
        message: "Username cannot contain spaces.",
      }),
    password: z
      .string()
      .min(3, {
        message: "Password must be at least 3 characters.",
      })
      .max(20, {
        message: "Password must be at most 20 characters.",
      })
      // Optional password
      .optional()
      .or(z.literal("")),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const [error, setError] = useState("");

  const [isLogin, setIsLogin] = useState(true);
  const location = useLocation();

  const {
    setUserInfo: { setToken, setUsername: setStoreUsername },
  } = useIMDBStore();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setIsLogin(params.get("t") !== "signup");
    form.reset();
    setError("");
  }, [location, form]);

  const { createUser, validateUser } = useUser();

  const handleSignup = async (data: z.infer<typeof formSchema>) => {
    try {
      const res = await createUser({
        variables: { ...data, password: data.password || "" },
      });
      if (res.data?.createUser) {
        setToken(res.data.createUser.password);
        setStoreUsername(res.data.createUser.username);

        window.location.href = "/";
      }
    } catch (error: unknown) {
      setError((error as Error).message);
    }
  };

  const handleLogin = async (data: z.infer<typeof formSchema>) => {
    try {
      const res = await validateUser({
        variables: { ...data, password: data.password || "" },
      });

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
  };

  return (
    <div className="flex items-center justify-center mt-20">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>{isLogin ? "Sign in" : "Create account"}</CardTitle>
          <CardDescription>
            {isLogin
              ? "Sign with username and password."
              : "Create account with a username and optionally a password."}
          </CardDescription>
        </CardHeader>
        {error ? (
          <div className="px-5 pb-5">
            <div
              className="bg-red-100 border p-5 border-red-400 text-red-700 px-4 py-3 rounded relative"
              role="alert"
            >
              <strong className="font-bold">Error: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          </div>
        ) : null}
        <Form {...form}>
          <form
            onSubmit={
              isLogin
                ? form.handleSubmit(handleLogin)
                : form.handleSubmit(handleSignup)
            }
          >
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="username">Username</FormLabel>
                      <FormControl>
                        <Input
                          id="username"
                          type="text"
                          placeholder={
                            isLogin ? "Enter your username" : "Enter username"
                          }
                          {...field}
                          required
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <div className="space-y-2">
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel htmlFor="password">Password</FormLabel>
                      <FormControl>
                        <Input
                          id="password"
                          type="password"
                          placeholder={
                            isLogin
                              ? "Enter your password"
                              : "Enter password (Optional)"
                          }
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" className="w-full bg-gray-900">
                {isLogin ? "Sign in" : "Create account"}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
