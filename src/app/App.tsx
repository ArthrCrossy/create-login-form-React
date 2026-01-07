import { useState } from 'react';
import { Login } from './components/Login';
import { SignUp } from './components/SignUp';

export default function App() {
  const [showLogin, setShowLogin] = useState(true);

  return (
    <div className="size-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
      {showLogin ? (
        <Login onSwitchToSignUp={() => setShowLogin(false)} />
      ) : (
        <SignUp onSwitchToLogin={() => setShowLogin(true)} />
      )}
    </div>
  );
}