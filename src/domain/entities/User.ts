export default class User {
	constructor(
		private readonly id: string,
		private email: string,
		private username: string,
		private bio: string,
	) {
		this.validate();
	}

	public getId(): string {
		return this.id;
	}

	public getEmail(): string {
		return this.email;
	}

	public getUsername(): string {
		return this.username;
	}

	public getBio(): string {
		return this.bio;
	}
	private validate(): void {
		if (!this.isIdValid()) {
			throw new Error("User id must be a valid UUID");
		}

		if (!this.isEmailValid()) {
			throw new Error("Email must be valid");
		}

		if (!this.isUsernameValid()) {
			throw new Error(
				"Username must contain only letters, numbers or underscores and be between 3 and 20 characters",
			);
		}

		if (!this.isBioValid()) {
			throw new Error("Bio cannot exceed 160 characters");
		}
	}

	public isIdValid(): boolean {
		return this.id.trim().length > 0;
	}

	public isEmailValid(): boolean {
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

		return emailRegex.test(this.email);
	}

	public isUsernameValid(): boolean {
		const username = this.username.trim();

		if (username.length < 3 || username.length > 20) {
			return false;
		}

		const usernameRegex = /^[a-zA-Z0-9_]+$/;

		return usernameRegex.test(username);
	}

	public isBioValid(): boolean {
		const bio = this.bio;

		return bio.length <= 160;
	}
}
