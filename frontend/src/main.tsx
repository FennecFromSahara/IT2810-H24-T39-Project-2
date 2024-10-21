// Main entry point for the frontend application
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

// Render the application
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ApolloProvider client={client}>
      <Router basename="/project2">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <App />
          </main>
          <Footer />
        </div>
      </Router>
    </ApolloProvider>
  </StrictMode>,
);
