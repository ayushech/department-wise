import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav style={{
            background: 'rgba(15, 23, 42, 0.8)',
            backdropFilter: 'blur(10px)',
            borderBottom: '1px solid var(--glass-border)',
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            padding: '1rem 0'
        }}>
            <div className="container" style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <Link to="/" style={{
                    fontSize: '1.5rem',
                    fontWeight: 'bold',
                    background: 'var(--accent-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    ABES Achievements
                </Link>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <Link to="/" className="btn btn-secondary" style={{ border: 'none' }}>Home</Link>
                    <Link to="/add" className="btn btn-primary">Add Achievement</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
