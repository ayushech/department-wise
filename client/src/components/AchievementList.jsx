import React from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const AchievementList = ({ achievements, onDelete }) => {
    const handleDelete = async (id) => {
        console.log('Delete button clicked for ID:', id);

        try {
            console.log('Sending delete request to API...');
            await axios.delete(`http://localhost:5000/api/achievements/${id}`);
            console.log('Delete successful, calling onDelete');
            onDelete(id);
        } catch (error) {
            console.error('Error deleting achievement:', error);
            alert('Failed to delete achievement. Please try again.');
        }
    };

    const formatDate = (dateString) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString(undefined, options);
    };

    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '2rem'
        }}>
            {achievements.map((achievement) => (
                <div key={achievement._id} className="card fade-in">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        marginBottom: '1rem'
                    }}>
                        <span style={{
                            background: 'rgba(99, 102, 241, 0.1)',
                            color: 'var(--primary-color)',
                            padding: '0.25rem 0.75rem',
                            borderRadius: '1rem',
                            fontSize: '0.75rem',
                            fontWeight: '600',
                            textTransform: 'uppercase'
                        }}>
                            {achievement.category}
                        </span>
                        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                            {formatDate(achievement.date)}
                        </span>
                    </div>

                    <h3 style={{ marginBottom: '0.5rem', fontSize: '1.25rem' }}>{achievement.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.875rem' }}>
                        {achievement.department}
                    </p>
                    <p style={{ marginBottom: '1.5rem', lineHeight: '1.5' }}>
                        {achievement.description}
                    </p>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto' }}>
                        <Link to={`/edit/${achievement._id}`} className="btn btn-secondary" style={{ flex: 1, textAlign: 'center' }}>
                            Edit
                        </Link>
                        <button
                            onClick={() => handleDelete(achievement._id)}
                            className="btn"
                            style={{
                                flex: 1,
                                background: 'rgba(236, 72, 153, 0.1)',
                                color: 'var(--secondary-color)',
                                border: '1px solid rgba(236, 72, 153, 0.2)'
                            }}
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AchievementList;
