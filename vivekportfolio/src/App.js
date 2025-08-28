import logo from './logo.svg';
import './App.css';
import Portfolio from './components/Index';
import Header from './components/Header';
import ContactSection from './components/Contact';
import About from './components/About';
import Services from './components/Services';
import Projects from './components/Project';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return<>
<BrowserRouter>
<Routes>
  <Route path="/"element={<Portfolio></Portfolio>}></Route>
  <Route path='/header' element={<Header/>}></Route>
  <Route path="/contact" element={<ContactSection></ContactSection>}/>
  <Route path ='/about' element={<About></About>}/>
  <Route path='/project' element={<Projects></Projects>}/>
  <Route path='/services' element={<Services></Services>}/>
</Routes>
    {/* <Header/>
    <ContactSection/>
    <About/>
    <Services/>
    <Projects/> */}
    </BrowserRouter>
  </>
}

export default App;
