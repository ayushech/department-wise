import React, { useState, useEffect } from 'react';
import axios from 'axios';
import AchievementList from '../components/AchievementList';

const Home = () => {
    const [achievements, setAchievements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAchievements = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/achievements');
                setAchievements(res.data);
            } catch (error) {
                console.error('Error fetching achievements:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchAchievements();
    }, []);

    const handleDelete = (id) => {
        setAchievements(achievements.filter((achievement) => achievement._id !== id));
    };

    return (
        <div className="container" style={{ paddingBottom: '2rem' }}>
            <div style={{
                textAlign: 'center',
                padding: '4rem 0 2rem',
                marginBottom: '2rem'
            }}>
                <h1 className="fade-in" style={{
                    fontSize: '3rem',
                    marginBottom: '1rem',
                    background: 'var(--accent-gradient)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Department Achievements
                </h1>
                <p className="fade-in" style={{
                    color: 'var(--text-secondary)',
                    fontSize: '1.2rem',
                    maxWidth: '600px',
                    margin: '0 auto'
                }}>
                    Tracking excellence across all departments at ABES Engineering College.
                </p>
            </div>

            {loading ? (
                <div style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Loading...</div>
            ) : (
                <AchievementList achievements={achievements} onDelete={handleDelete} />
            )}
        </div>
    );
};

export default Home;
