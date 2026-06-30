import User from "@domain/entities/User.js";

export default interface IUserRepository {
	save(user: User): Promise<void>;
	delete(userId: string): Promise<void>;
	findByUsername(username: string): Promise<User | null>;
	findByEmail(email: string): Promise<User | null>;
    existsByUsername(username: string): Promise<boolean>;
    existsByEmail(email: string): Promise<boolean>;
}
