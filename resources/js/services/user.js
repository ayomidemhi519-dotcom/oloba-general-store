export const getUserFromStorage = () => {
    const user = localStorage.getItem('auth_user');
    return user ? JSON.parse(user) : null;
}
