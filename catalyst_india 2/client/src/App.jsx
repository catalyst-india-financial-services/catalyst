import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Layout from './components/Layout';
import Landing from './pages/Landing';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Landing />} />
          <Route path="about" element={<Landing />} />
          <Route path="loans" element={<Landing />} />
          <Route path="mutual-funds" element={<Landing />} />
          <Route path="insurance" element={<Landing />} />
          <Route path="consulting" element={<Landing />} />
          <Route path="promotions" element={<Landing />} />
          <Route path="contact" element={<Landing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

