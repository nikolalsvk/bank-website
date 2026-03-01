import "./App.css";
import React from "react";
import { Switch, BrowserRouter as Router, Route } from "react-router-dom";
import BankHome from "./components/BankHome";

function App() {
  return (
    <Router basename='/bank-website'>
      <Switch>
        <Route path="/:path(|bank-home)">
          <BankHome/>
        </Route>
      </Switch>
    </Router>
  );
}

export default App;
