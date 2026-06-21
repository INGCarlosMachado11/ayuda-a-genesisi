import { useState } from 'react';
import Login from './components/Login.jsx';
import TacticalDashboard from './components/TacticalDashboard.jsx';

function App() {
  const [authenticated, setAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [adminCreds, setAdminCreds] = useState({ email: 'admin@comando.mil.ve', password: 'Alfa123*' });
  const [createdUsers, setCreatedUsers] = useState([]);

  const handleLogin = (user) => {
    setCurrentUser(user);
    setAuthenticated(true);
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setCurrentUser(null);
  };

  const handleChangeAdminCredentials = ({ email, password }) => {
    setAdminCreds({ email, password });
    if (currentUser?.isAdmin) {
      setCurrentUser({ ...currentUser, email });
    }
  };

  const handleCreateUser = (user) => {
    setCreatedUsers((prev) => [...prev, user]);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      {authenticated ? (
        <TacticalDashboard
          currentUser={currentUser}
          adminCreds={adminCreds}
          createdUsers={createdUsers}
          onChangeAdminCredentials={handleChangeAdminCredentials}
          onCreateUser={handleCreateUser}
          onLogout={handleLogout}
        />
      ) : (
        <Login onLoginSuccess={handleLogin} adminCreds={adminCreds} createdUsers={createdUsers} />
      )}
    </div>
  );
}

export default App;
