import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import Navbar from './components/layout/Navbar.tsx';
import Footer from './components/layout/Footer.tsx';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <App />
      </main>
      <Footer />
    </div>
  </StrictMode>,
);
