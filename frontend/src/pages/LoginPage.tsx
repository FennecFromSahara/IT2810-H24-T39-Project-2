import { useState, useEffect } from "react";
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
import { useLocation, useNavigate } from "react-router-dom";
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
import { GoogleLogin, CredentialResponse } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

// Define the schema for form validation using Zod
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

// Define a type for the decoded Google token payload
interface GoogleTokenPayload {
  email_verified: boolean;
  name: string;
}

/**
 * Login page with a form to sign in or create an account
 */
export default function LoginPage() {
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

  const navigate = useNavigate();

  const {
    setUserInfo: { setToken, setUsername: setStoreUsername },
  } = useIMDBStore();

  const { createUser, validateUser, googleLogin } = useUser();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setIsLogin(params.get("t") !== "signup");
    form.reset();
    setError("");
  }, [location, form]);

  const handleSignup = async (data: z.infer<typeof formSchema>) => {
    try {
      const res = await createUser({
        variables: { ...data, password: data.password || "" },
      });
      if (res.data?.createUser) {
        setToken(res.data.createUser.password);
        setStoreUsername(res.data.createUser.username);

        navigate("/");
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

        navigate("/");
      }
    } catch (error: unknown) {
      setError((error as Error).message);
    }
  };

  // Handle successful Google login
  const handleGoogleSuccess = async (
    credentialResponse: CredentialResponse,
  ) => {
    if (credentialResponse.credential) {
      try {
        const decoded: GoogleTokenPayload = jwtDecode(
          credentialResponse.credential,
        );

        if (!decoded.email_verified) {
          setError("Google account email not verified.");
          return;
        }

        // Send the credential to your backend via the googleLogin mutation
        const res = await googleLogin({
          variables: {
            token: credentialResponse.credential,
          },
        });

        if (res.data?.googleLogin) {
          setToken(res.data.googleLogin.token);
          setStoreUsername(res.data.googleLogin.user.username);
          navigate("/");
        } else {
          setError("Google authentication failed.");
        }
      } catch (error: unknown) {
        setError("Google authentication failed.");
        console.error("Google Login Error:", error);
      }
    } else {
      setError(
        "Google authentication was unsuccessful. No credential returned.",
      );
    }
  };

  // Handle failed Google login
  const handleGoogleFailure = () => {
    setError("Google authentication was unsuccessful. Please try again.");
  };

  return (
    <div className="flex items-center justify-center mt-20">
      <Card className="w-full max-w-md mx-auto">
        <CardHeader>
          <CardTitle>{isLogin ? "Sign in" : "Create account"}</CardTitle>
          <CardDescription>
            {isLogin
              ? "Sign in with your username and password."
              : "Create an account with a username and optionally a password."}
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
                          data-testid="login-username-input"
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
                          data-testid="login-password-input"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </CardContent>
            {/* Adjusted CardFooter */}
            <CardFooter className="flex flex-col items-center space-y-4 w-full">
              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full"
                data-testid="login-submit-button" // Changed from "movie-details-submit-review" to "login-submit-button"
              >
                {isLogin ? "Sign in" : "Create account"}
              </Button>

              {/* Divider */}
              <div className="flex items-center w-full">
                <hr className="flex-grow bg-border" />
                <span className="px-2 text-muted-foreground">OR</span>
                <hr className="flex-grow bg-border" />
              </div>

              {/* Google Login Button */}
              <div className="w-full flex justify-center">
                <GoogleLogin
                  onSuccess={handleGoogleSuccess}
                  onError={handleGoogleFailure}
                />
              </div>
            </CardFooter>
          </form>
        </Form>
      </Card>
    </div>
  );
}
