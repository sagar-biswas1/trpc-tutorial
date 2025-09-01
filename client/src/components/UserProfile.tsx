/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState, useEffect } from 'react';
import { trpc } from '../utils/trpc';
import { useAuth } from '../context/AuthContext';

export function UserProfile() {
    const { user } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const profile = await trpc.user.profile.query();
                setName(profile.name || '');
                setEmail(profile.email);
                // eslint-disable-next-line @typescript-eslint/no-unused-vars
            } catch (err) {
                setError('Failed to fetch profile');
            }
        };

        fetchProfile();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setMessage('');
        setError('');

        try {
            await trpc.user.updateProfile.mutate({ name, email });
            setMessage('Profile updated successfully');
        } catch (err) {
            setError('Failed to update profile');
        }
    };

    if (!user) return <div>Please log in to view your profile</div>;

    return (
        <div className="user-profile">
            <h2>Your Profile</h2>
            {message && <div className="success">{message}</div>}
            {error && <div className="error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Update Profile</button>
            </form>
        </div>
    );
}
