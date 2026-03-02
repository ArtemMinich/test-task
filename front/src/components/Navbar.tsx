import type { UserInfo } from '../types';

interface NavbarProps {
  userInfo: UserInfo | null;
  onLogout: () => void;
}

function Navbar({ userInfo, onLogout }: NavbarProps) {
  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '12px 24px',
      backgroundColor: '#1976d2',
      color: 'white',
    }}>
      <h3 style={{ margin: 0 }}>Test App</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {userInfo && (
          <span>
            {userInfo.username} ({userInfo.roles.join(', ')})
          </span>
        )}
        <button
          onClick={onLogout}
          style={{
            padding: '6px 16px',
            backgroundColor: 'white',
            color: '#1976d2',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
