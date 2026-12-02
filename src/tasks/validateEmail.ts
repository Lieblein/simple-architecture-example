const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function validateEmail(value: string): string | null {
    if (value.trim() === '') {
        return 'Email is required';
    }

    if (!EMAIL_REGEX.test(value)) {
        return 'Invalid email format';
    }

    return null;
}