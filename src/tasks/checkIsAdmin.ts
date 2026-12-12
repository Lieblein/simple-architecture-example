const ADMIN_EMAIL = 'admin@gmail.com';

export default function checkIsAdmin(email: string | null): boolean {
    return email?.trim().toLowerCase() === ADMIN_EMAIL;
}
