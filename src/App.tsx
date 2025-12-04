import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import CharacterPage from './pages/CharacterPage'
import CharacterDetailsPage from './pages/CharacterDetailsPage'

function App() {



  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<CharacterPage />} />
        <Route path="/character/:id" element={<CharacterDetailsPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
