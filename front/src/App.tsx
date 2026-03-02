import { useEffect, useState } from 'react';
import keycloak from './keycloak';
import Navbar from './components/Navbar';
import Products from './components/Products';
import AdminPanel from './components/AdminPanel';
import type { UserInfo } from './types';
import api from './api';

function App() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    api.get<UserInfo>('/users/me').then((res) => setUserInfo(res.data));
  }, []);

  const isAdmin = userInfo?.roles.includes('admin') ?? false;

  return (
    <div style={{ fontFamily: 'Arial, sans-serif' }}>
      <Navbar userInfo={userInfo} onLogout={() => keycloak.logout()} />
      <div style={{ padding: '20px', maxWidth: '1000px', margin: '0 auto' }}>
        {isAdmin ? <AdminPanel /> : <Products />}
      </div>
    </div>
  );
}

export default App;
