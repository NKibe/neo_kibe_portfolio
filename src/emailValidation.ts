export function validateEmail(email: string | null): boolean {
	if (email === null || email === '') return false;
	return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}