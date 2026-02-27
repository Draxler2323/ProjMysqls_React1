// const { default: Bayeur } = require("./components/Bayeur");
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Add from './pages/Add';
import Home from './Home';
// import './assets/bootstrap/css/bootstrap.min.css'
import 'bootstrap/dist/css/bootstrap.css'
import Edite from './pages/Edite';
import Bayeur from './pages/Bayeur';
import Delete from './pages/Delete';
// import Navbar from 'react-bootstrap/Navbar'
// import Nav from 'react-bootstrap/Nav'
// import Container from 'react-bootstrap/Container'
import Detail from './pages/Detail';
import NavBars from './components/nav/NavBars';
import Salarie from './pages/Salarie';
import Prime from './pages/Prime';
import Salprime from './pages/Salprime';
import AddSalarie from './pages/AddSalarie';
import Fonction from './pages/Fonction';
import Salfonction from './pages/Salfonction';
import InitFonct from './pages/InitFonct';
import AddInitFonct from './pages/AddInitFonct';
 
// import Edite from './components/Edite';

function App() {
  return (
    <>
      <NavBars/> 
      <BrowserRouter>
        <div className="container">



          {/* <nav>
            <Link to="/">Home</Link> | {" "}
            <Link to="/bayeur">Bayeur</Link>
            
          </nav>  */}
          <br />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/add' element={<Add />} />
            <Route path='/addsalarie' element={<AddSalarie/>} />
            <Route path='/addinitfonct' element={<AddInitFonct/>} />
            <Route path='/Edite/:id' element={<Edite />} />
            <Route path='/delete/:id' element={<Delete />} />
            <Route path='/detail/:id' element={<Detail />} />
            <Route path='/bayeur' element={<Bayeur />} />
            <Route path='/salarie' element={<Salarie />} />
            <Route path='/prime/:salid'  element={<Prime/>}/>
            <Route path='/salprime'  element={<Salprime/>}/>
            <Route path='/fonction/:id'  element={<Fonction/>}/>
            <Route path='/salfonction'  element={<Salfonction/>}/>
            <Route path='/initFonct'  element={<InitFonct/>}/>
          </Routes>
        </div>
      </BrowserRouter>

    </>
  );
}

export default App;
