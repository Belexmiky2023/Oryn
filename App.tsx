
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
import { DataProvider } from './context/DataContext';

const App: React.FC = () => {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <div className="min-h-screen bg-[#050505] text-white selection:bg-[#39FF14] selection:text-black">
            <Navbar />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/vote" element={<Vote />} />
                <Route path="/gift" element={<Gift />} />
                <Route path="/rate" element={<RateUs />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/success" element={<Success />} />
              </Routes>
            </main>
            
            <footer className="py-12 border-t border-white/5 mt-20">
               <div className="max-w-7xl mx-auto px-4 text-center">
                  <div className="text-xl font-black text-[#39FF14] mb-4 tracking-tighter italic">ORYN SERVER</div>
                  <p className="text-gray-500 text-sm uppercase font-bold tracking-[0.3em]">Built for the editing elite © 2024</p>
                  <div className="flex justify-center gap-6 mt-8">
                     <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-colors uppercase text-xs font-bold tracking-widest">Discord</a>
                     <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-colors uppercase text-xs font-bold tracking-widest">Telegram</a>
                     <a href="#" className="text-gray-400 hover:text-[#39FF14] transition-colors uppercase text-xs font-bold tracking-widest">Instagram</a>
                  </div>
               </div>
            </footer>
          </div>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
};

export default App;
