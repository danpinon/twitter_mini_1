import Tweet from "@domain/entities/Tweet.js";
import type TweetRepository from "@domain/repositories/ITweetRepository.js";

export default class InMemoryTweetRepository implements TweetRepository {
	private tweets: Map<string, Tweet> = new Map();

	public async save(tweet: Tweet): Promise<void> {
		this.tweets.set(tweet.getId(), tweet);
	}
	public async delete(userId: string): Promise<void> {
		const tweets = this.tweets;
		tweets.delete(userId);
	}
	public async update(id: string, tweet: Tweet): Promise<void> {
		const tweets = this.tweets;
        if (!tweets.has(id)) return
        this.delete(id)
		tweets.set(tweet.getId(), tweet);
	}
	public async findById(tweetId: string): Promise<Tweet | null> {
		const tweet: Tweet | undefined = this.tweets.get(tweetId);
		return tweet ?? null;
	}
}
