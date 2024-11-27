// main.tsx
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";

// Styles and Components
import "./index.css";
import App from "./App.tsx";
import Navbar from "./components/layout/Navbar.tsx";
import Footer from "./components/layout/Footer.tsx";

// Apollo
import { ApolloProvider } from "@apollo/client";
import client from "./lib/apollo/apolloClient.ts";

import { ThemeProvider } from "@/components/theme-provider";

// Google provider
import { GoogleOAuthProvider } from "@react-oauth/google";

// Access the environment variable
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

if (!GOOGLE_CLIENT_ID) {
  console.error(
    "Google Client ID is not set. Please check your environment variables.",
  );
}

// Render the application
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID!}>
        <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
          <Router basename="/project2">
            <div className="flex flex-col min-h-screen">
              <Navbar />
              <main className="flex-grow">
                <App />
              </main>
              <Footer />
            </div>
          </Router>
        </ThemeProvider>
      </GoogleOAuthProvider>
    </ApolloProvider>
  </StrictMode>,
);
