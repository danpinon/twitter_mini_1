import Follow from "@domain/entities/Follow.js";

export default interface IFollowRepository {
	save(follow: Follow): Promise<void>;
	delete(followId: string): Promise<void>;
	exists(followId: string): Promise<boolean>;
	findFollowersOf(userId: string): Promise<string[]>;
	findFollowingOf(userId: string): Promise<string[]>;
}
