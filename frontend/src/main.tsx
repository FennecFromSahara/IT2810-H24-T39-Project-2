import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import Navbar from './components/layout/Navbar.tsx';
import Footer from './components/layout/Footer.tsx';
import { BrowserRouter as Router } from 'react-router-dom';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router basename="/project2">
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <App />
        </main>
        <Footer />
      </div>
    </Router>
  </StrictMode>,
);
