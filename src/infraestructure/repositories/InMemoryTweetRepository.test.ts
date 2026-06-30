import { describe, expect, it, beforeEach } from "vitest";

import Tweet from "@domain/entities/Tweet.js";
import InMemoryTweetRepository from "./InMemoryTweetRepository.js";

describe("InMemoryTweetRepository", () => {
	let repository: InMemoryTweetRepository;
	beforeEach(() => {
		repository = new InMemoryTweetRepository();
	});
	describe("save", () => {
		it("should persist user", async () => {
			const tweet: Tweet = new Tweet("id", "authorId", "Foo", new Date());
			await repository.save(tweet);

			expect(await repository.findById(tweet.getId())).toBe(tweet);
		});
		it("should override user if exists", async () => {
			const tweet: Tweet = new Tweet("id", "authorId", "Foo", new Date());
			const tweetOverride: Tweet = new Tweet(
				"id",
				"authorId2",
				"Foo",
				new Date(),
			);

			await repository.save(tweet);
			await repository.save(tweetOverride);

			expect(await repository.findById(tweetOverride.getId())).toBe(
				tweetOverride,
			);
			expect(await repository.findById(tweet.getId())).not.toBe(tweet);
		});
	});
	describe("delete", () => {
		it("should not persist tweet", async () => {
			const tweet: Tweet = new Tweet("id", "authorId", "Foo", new Date());

			await repository.save(tweet);
			await repository.delete(tweet.getId());
			expect(await repository.findById(tweet.getId())).not.toBe(tweet);
		});
		it("should not fail when user not found", async () => {});
	});
	describe("update", () => {
		it("should update tweet with same id and different properties", async () => {
			const tweet: Tweet = new Tweet(
				"fooId",
				"fooAuthorId",
				"Foo",
				new Date(),
			);
			const newTweet: Tweet = new Tweet(
				"barId",
				"barAuthorId",
				"Bar",
				new Date(),
			);

			await repository.save(tweet);
			await repository.update(tweet.getId(), newTweet);

			expect(await repository.findById(newTweet.getId())).toStrictEqual(
				newTweet,
			);
			expect(await repository.findById(tweet.getId())).not.toStrictEqual(
				tweet,
			);
		});
	});
	describe("findById", () => {
		it("should find saved tweet", async () => {
			const tweet: Tweet = new Tweet("id", "authorId", "Foo", new Date());
			await repository.save(tweet);

			expect(await repository.findById(tweet.getId())).toBe(tweet);
		});
		it("should not find not saved tweet", async () => {
			const tweet: Tweet = new Tweet("id", "authorId", "Foo", new Date());

			expect(await repository.findById(tweet.getId())).not.toBe(tweet);
			expect(await repository.findById(tweet.getId())).toBe(null);
		});
		it("should not find wrong id tweet", async () => {
			const tweet: Tweet = new Tweet("id", "authorId", "Foo", new Date());
			await repository.save(tweet);

			expect(await repository.findById("id2")).not.toBe(tweet);
			expect(await repository.findById("id2")).toBe(null);
		});
	});
});
