import { useState, useEffect } from 'react';
import { trpc } from '../utils/trpc';

export function AdminDashboard() {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const [users, setUsers] = useState<any[]>([]);
    const [page, setPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchUsers = async () => {
        try {
            const result = await trpc.admin.listUsers.query({ page, limit: 10 });
            setUsers(result.users);
            setLoading(false);
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            console.error(err);
            setError('Failed to fetch users');
            setLoading(false);
        }
    };

    const updateUserStatus = async (userId: number, status: 'active' | 'inactive' | 'banned') => {
        try {
            await trpc.admin.updateUserStatus.mutate({ userId, status });
            fetchUsers(); // Refresh the list
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (err) {
            setError('Failed to update user status');
        }
    };

    useEffect(() => {
        fetchUsers();
    }, [page]);

    if (loading) return <div>Loading...</div>;
    if (error) return <div className="error">{error}</div>;

    return (
        <div className="admin-dashboard">
            <h2>Admin Dashboard</h2>
            <div className="user-list">
                {users.map((user) => (
                    <div key={user.id} className="user-item">
                        <span>{user.email}</span>
                        <span>Status: {user.status}</span>
                        <div className="actions">
                            <button onClick={() => updateUserStatus(user.id, 'active')}>
                                Activate
                            </button>
                            <button onClick={() => updateUserStatus(user.id, 'inactive')}>
                                Deactivate
                            </button>
                            <button onClick={() => updateUserStatus(user.id, 'banned')}>
                                Ban
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            <div className="pagination">
                <button
                    onClick={() => setPage(p => Math.max(1, p - 1))}
                    disabled={page === 1}
                >
                    Previous
                </button>
                <span>Page {page}</span>
                <button onClick={() => setPage(p => p + 1)}>
                    Next
                </button>
            </div>
        </div>
    );
}
