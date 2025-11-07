// import logo from './logo.svg';
import { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import About from './components/About';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import { BrowserRouter as Router, Routes, Route, link } from "react-router-dom";

function App() {
   const [mode, setMode] = useState('light');
   const [alert, setAlert] = useState(null);

   const showAlert = (message,type)=> {
    setAlert({
    msg: message,
    type: type
   })}

   setTimeout(() => {
     setAlert(null)
   }, 1000);

   const toggleMode = ()=>{
    if(mode === 'light'){
      setMode('dark')
      document.body.style.backgroundColor = '#042743'
      showAlert("Dark mode has been enabled", "Success")
    }
    else{
      setMode('light')
      document.body.style.backgroundColor = 'white'
      showAlert("light mode has been enabled", "Success")
    }
   }
  return (
   <>
   <Router>
   <Navbar title="TextUtitls" mode={mode} aboutText= "About us" toggleMode={toggleMode}/>
   <Alert alert={alert}/>
   <div className="container">
   <Routes>
          <Route path="/about" element={<About />}/>
          <Route path="/" element = {<TextForm showAlert={showAlert} heading="Enter your Text below"  mode={mode}/>}/>
   </Routes>
   </div>
   </Router>
   </>
  );
}
export default App;
