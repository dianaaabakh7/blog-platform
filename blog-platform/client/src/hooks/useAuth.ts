import { useState } from 'react';

export function useAuth() {

    const [user] = useState({ id: '1', name: 'Диана', token: 'fake-jwt-token' });

    return { user };
}