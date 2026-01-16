import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import Jogador from '../pages/Jogador';

export default function PageRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/jogador/:id" element={<Jogador />} />
    </Routes>
  );
}
