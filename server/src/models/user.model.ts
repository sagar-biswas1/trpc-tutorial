export interface User {
    id: string;
    email: string;
    password: string;
    isAdmin: boolean;
    status: 'active' | 'inactive' | 'banned';
    name?: string;
    createdAt: string;
    updatedAt: string;
}
