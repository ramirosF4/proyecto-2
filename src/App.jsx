import React from 'react'; 
import Login from './pages/Login.jsx'; 
import Registro from './pages/Registro.jsx'; 
import Home from './pages/Home.jsx';
import Error from './pages/Error.jsx';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; 
import Usuario from './pages/Usuario.jsx';
import Personaje from './pages/Personaje.jsx';
import RutasPrivadas from './routes/RutasPrivadas.jsx';
import RutasPublicas from './routes/RutasPublicas.jsx';

const App = ()=> {
  return (
      <BrowserRouter>
      <Routes>
        <Route path='/' element= {<RutasPrivadas><Home/></RutasPrivadas>}/>
        <Route path='/login' element={<RutasPublicas><Login/></RutasPublicas>}/>
        <Route path='/registro' element={<RutasPrivadas><Registro/></RutasPrivadas>}/>
        <Route path='/usuario/:nombre' element = {<RutasPrivadas><Usuario/></RutasPrivadas>}/>
        <Route path='/personaje/:id' element = {<Personaje/>}/>
        <Route path='*' element={<Error/>}/>
      </Routes>
      </BrowserRouter>
  )
}

export default App