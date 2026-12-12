function checkIsEmpty(value: string) {
    return value.trim() === '';
}

function checkIsEmail(value: string) {
    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return EMAIL_REGEX.test(value);
}

export default function validateEmail(value: string): string | null {
    if (checkIsEmpty(value)) {
        return 'Email is required';
    }

    if (!checkIsEmail(value)) {
        return 'Invalid email format';
    }

    return null;
}