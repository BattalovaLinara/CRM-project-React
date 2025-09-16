import React from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Form from "./Form";
import Table from './table/Table';
import NavPanel from './NavPanel';
import Edit from './Edit';


class App extends React.Component {

  render() { 

    return (
      <Router>
        <div>
        <NavPanel />

        <Routes>    
        <Route path="/" element={<Form />} />
        <Route path="/table" element={<Table/>} />
        <Route path="/requests/:id" element={<Edit />} />
        </Routes>

        </div>        
      </Router>
    );
  }
}
 
export default App;
