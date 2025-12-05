import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const AchievementForm = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        department: '',
        category: 'Event'
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = !!id;

    useEffect(() => {
        if (isEditMode) {
            const fetchAchievement = async () => {
                try {
                    // Since there is no single get endpoint in the provided routes, we might need to fetch all and filter
                    // OR assume the user will implement a get by ID endpoint.
                    // Looking at the routes provided in step 0, there IS NO get by ID endpoint.
                    // I should probably add one to the backend or fetch all and filter client side.
                    // For now, let's fetch all and filter client side to avoid backend changes if possible,
                    // but a get by ID is better.
                    // Wait, I see `router.put('/:id'...)` and `router.delete('/:id'...)` but no `router.get('/:id'...)`.
                    // I will fetch all and find the one I need.
                    const res = await axios.get('http://localhost:5000/api/achievements');
                    const achievement = res.data.find(a => a._id === id);
                    if (achievement) {
                        setFormData({
                            title: achievement.title,
                            description: achievement.description,
                            date: achievement.date.split('T')[0], // Format for date input
                            department: achievement.department,
                            category: achievement.category
                        });
                    }
                } catch (error) {
                    console.error('Error fetching achievement:', error);
                }
            };
            fetchAchievement();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            if (isEditMode) {
                await axios.put(`http://localhost:5000/api/achievements/${id}`, formData);
            } else {
                await axios.post('http://localhost:5000/api/achievements', formData);
            }
            navigate('/');
        } catch (error) {
            console.error('Error saving achievement:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container fade-in" style={{ maxWidth: '600px', marginTop: '2rem' }}>
            <div className="card">
                <h2 style={{ marginBottom: '1.5rem', textAlign: 'center' }}>
                    {isEditMode ? 'Edit Achievement' : 'Add New Achievement'}
                </h2>
                <form onSubmit={handleSubmit}>
                    <div className="input-group">
                        <label className="input-label">Title</label>
                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Department</label>
                        <input
                            type="text"
                            name="department"
                            value={formData.department}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Category</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="input-field"
                        >
                            <option value="Event">Event</option>
                            <option value="Hackathon">Hackathon</option>
                            <option value="Research Paper">Research Paper</option>
                            <option value="Workshop">Workshop</option>
                            <option value="Award">Award</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="input-group">
                        <label className="input-label">Date</label>
                        <input
                            type="date"
                            name="date"
                            value={formData.date}
                            onChange={handleChange}
                            className="input-field"
                            required
                        />
                    </div>

                    <div className="input-group">
                        <label className="input-label">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            className="input-field"
                            rows="4"
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ width: '100%' }}
                        disabled={loading}
                    >
                        {loading ? 'Saving...' : (isEditMode ? 'Update Achievement' : 'Add Achievement')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AchievementForm;
