import { FiCheckCircle } from 'react-icons/fi';

function Navbar() {
  return (
    <header className="navbar">
      <div className="brand-block">
        <h1>TaskFlow</h1>
        <p>Organize. Focus. Achieve.</p>
      </div>
      <div className="nav-badge">
        <FiCheckCircle style={{ marginRight: '0.35rem' }} />
        Focus mode ready
      </div>
    </header>
  );
}

export default Navbar;
