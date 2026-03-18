import { BrowserRouter, Route, Routes } from 'react-router-dom'

import './App.css'
import HomeScreen from './pages/HomeScreen'
import Navbar from './Pages/Navbar'
import { Browse } from './Pages/Browse'
import Detail from './Components/Detail'
import BrowseByGenre from './Pages/BrowseByGenre'
import SearchResult from './Pages/SearchResult'


function App() {


  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<HomeScreen />} />
        <Route path='/detail/:plateform/:id' element={<Detail />} />
        <Route path='/browse/:plateform' element={<Browse />} />
        <Route path='/browsebygenre/:plateform/:id' element={<BrowseByGenre />} />

        <Route path='/search/:plateform' element={<SearchResult />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
