import './App.css';
import { AuthProvider } from './context/AuthContext';
import { AuthForm } from './components/AuthForm';
import { UserProfile } from './components/UserProfile';
import { AdminDashboard } from './components/AdminDashboard';
import { useAuth } from './context/AuthContext';


function Dashboard() {
  const { user, logout } = useAuth();

  return (
    <div className="dashboard">
      <header>
        <h1>Welcome, {user?.name || 'User'}</h1>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="content">
        <UserProfile />
        {<AdminDashboard />}
      </div>
    </div>
  );
}
// const users = await trpc.admin.listUsers.query({ page: 1, limit: 10 });
function App() {
  // console.log(users)
  return (
    <AuthProvider>
      <div className="app">
        <AuthContent />
      </div>
    </AuthProvider>
  );
}

function AuthContent() {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return user ? <Dashboard /> : <AuthForm />;
}

export default App;
