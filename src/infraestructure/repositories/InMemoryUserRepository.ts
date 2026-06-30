import User from "@domain/entities/User.js";
import type IUserRepository from "@domain/repositories/IUserRepository.js";

export default class inMemoryUserRepository implements IUserRepository {
	private users: Map<string, User> = new Map();

	public async save(user: User): Promise<void> {
		this.users.set(user.getId(), user);
	}
	public async delete(userId: string): Promise<void> {
		this.users.delete(userId);
	}
	public async findByUsername(username: string): Promise<User | null> {
		const users: User[] = Array.from(this.users.values());
		const user: User | undefined = users.find(
			(user: User) => username === user.getUsername(),
		);
		return user ? user : null;
	}
	public async findByEmail(email: string): Promise<User | null> {
		const users: User[] = Array.from(this.users.values());
		const user: User | undefined = users.find(
			(user: User) => email === user.getEmail(),
		);
		return user ?? null;
	}
	public async existsByUsername(username: string): Promise<boolean> {
		const users: User[] = Array.from(this.users.values());
		const user: User | undefined = users.find(
			(user: User) => username === user.getUsername(),
		);
		return Boolean(user);
	}
	public async existsByEmail(email: string): Promise<boolean> {
		const users: User[] = Array.from(this.users.values());
		const user: User | undefined = users.find(
			(user: User) => email === user.getEmail(),
		);
		return Boolean(user);
	}
}
