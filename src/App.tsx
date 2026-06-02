import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';
import { QuizProvider } from '@/contexts/QuizContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Home from '@/pages/Home';
import Materi from '@/pages/Materi';
import MateriDetail from '@/pages/MateriDetail';
import Latihan from '@/pages/Latihan';
import TesIndomaretAlfamart from '@/pages/TesIndomaretAlfamart';
import Login from '@/pages/Login';
import NotFound from '@/pages/NotFound';

function App() {
  return (
    <AuthProvider>
      <QuizProvider>
        <div className="min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/materi" element={<Materi />} />
              <Route path="/materi/:id" element={<MateriDetail />} />
              <Route path="/latihan" element={<Latihan />} />
              <Route path="/tes-indomaret-alfamart" element={<TesIndomaretAlfamart />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </QuizProvider>
    </AuthProvider>
  );
}

export default App;
