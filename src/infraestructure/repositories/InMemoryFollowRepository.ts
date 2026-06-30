import type IFollowRepository from "@domain/repositories/IFollowRepository.js";
import Follow from "@domain/entities/Follow.js";

export default class InMemoryFollowRepository implements IFollowRepository {
	private follows: Map<string, Follow> = new Map();

	public async save(follow: Follow): Promise<void> {
		this.follows.set(follow.getId(), follow);
	}
	public async delete(followId: string): Promise<void> {
		this.follows.delete(followId);
	}
	public async exists(followId: string): Promise<boolean> {
		return this.follows.has(followId);
	}
	public async findFollowersOf(userId: string): Promise<string[]> {
		const follows: Follow[] = Array.from(this.follows.values());
		return follows
			.filter((follow: Follow) => follow.getFolloweeId() === userId)
			.map((follow) => follow.getFollowerId());
	}
	public async findFollowingOf(userId: string): Promise<string[]> {
		const follows: Follow[] = Array.from(this.follows.values());
		return follows
			.filter((follow: Follow) => follow.getFollowerId() === userId)
			.map((follow) => follow.getFolloweeId());
	}
}
