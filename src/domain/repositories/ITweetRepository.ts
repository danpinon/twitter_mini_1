import Tweet from "@domain/entities/Tweet.js";

export default interface IUserRepository {
	save(tweet: Tweet): Promise<void>;
	delete(userId: string): Promise<void>;
	update(id: string, tweet: Tweet): Promise<void>;
	findById(tweetId: string): Promise<Tweet | null>;
}
