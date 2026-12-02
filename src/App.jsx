import {
  BrowserRouter,
  Routes,
  Route,
  useNavigate
} from 'react-router-dom';

import './App.css';
import Employee from './employee';
import Employer from './employer';


function Login() {
  const navigate = useNavigate();

  function handleLogin(event) {
    event.preventDefault();

    let role = event.target.role.value;

    if (role == 'employee') {
      navigate('/employee');
    } else if (role == 'employer') {
      navigate('/employer');
    }
  }

  return (
    <div className="app-container">
      <div className="login-card">
        <h1>{import.meta.env.VITE_APP_NAME}</h1>
        <p> Leave Management System</p>

        <form onSubmit={handleLogin}>
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter your email"
            required
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter your password"
            required
          />

          <label>Select Role</label>
          <select name="role" required>
            <option value="">Choose your role</option>
            <option value="employer">Employer</option>
            <option value="employee">Employee</option>
          </select>

          <button type="submit">Login</button>
        </form>
      </div>
    </div>
  );
}


function App() {

  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route
          path="/employee"
          element={<Employee />}
        />

        <Route
          path="/employer"
          element={<Employer />}
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;