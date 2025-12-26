
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Vote from './pages/Vote';
import Gift from './pages/Gift';
import RateUs from './pages/RateUs';
import Admin from './pages/Admin';
import Success from './pages/Success';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataProvider';

const App: React.FC = () => {
  return (
    <DataProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-[#050505] text-white selection:bg-[#39FF14] selection:text-black">
            <Navbar />
            <main className="relative">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/vote" element={<Vote />} />
                <Route path="/gift" element={<Gift />} />
                <Route path="/rate" element={<RateUs />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/success" element={<Success />} />
              </Routes>
            </main>
            
            <footer className="py-20 border-t border-white/5 bg-black/50">
               <div className="max-w-7xl mx-auto px-4 text-center">
                  <div className="text-2xl font-black text-[#39FF14] mb-4 tracking-tighter italic neon-text uppercase">ORYN SERVER</div>
                  <p className="text-gray-500 text-sm uppercase font-bold tracking-[0.3em]">Built for the editing elite © 2024</p>
                  <div className="flex justify-center gap-8 mt-10">
                     <a href="https://t.me/oryn179" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-[#39FF14] transition-all uppercase text-xs font-bold tracking-widest border-b border-transparent hover:border-[#39FF14]">Telegram</a>
                     <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-all uppercase text-xs font-bold tracking-widest border-b border-transparent hover:border-[#39FF14]">Discord</a>
                     <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-all uppercase text-xs font-bold tracking-widest border-b border-transparent hover:border-[#39FF14]">Instagram</a>
                  </div>
               </div>
            </footer>
          </div>
        </Router>
      </AuthProvider>
    </DataProvider>
  );
};

export default App;
