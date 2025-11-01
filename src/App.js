import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import User from "./User";

function App() {
  return (
    <Router>
      <div>
        <h1>Dynamic Route Demo</h1>
        <nav>
          <ul>
            <li><Link to="/user/101">User 101</Link></li>
            <li><Link to="/user/202">User 202</Link></li>
            <li><Link to="/user/303">User 303</Link></li>
          </ul>
        </nav>

        <Routes>
          <Route path="/user/:id" element={<User />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
