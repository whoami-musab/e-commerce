export class Email {
    private constructor(
        public readonly value: string,
    ) { }

    static create(value: string): Email {
        const normalized = value.trim().toLowerCase();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalized)) {
            throw new Error('Invalid email address');
        }

        return new Email(normalized);
    }
}