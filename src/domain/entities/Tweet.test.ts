import { describe, expect, it } from "vitest";
import Tweet from "./Tweet.js";
import { randomUUID } from "node:crypto";

describe("Tweet", () => {
	describe("When Tweet created", () => {
		it("Then initial values are correctly assigned", () => {
			const id = randomUUID();
			const authorId = "id";
			const content = "   My tweet  ";
			const creationDate = new Date();

			const tweet: Tweet = new Tweet(id, authorId, content, creationDate);

			expect(tweet.getId()).toBe(id);
			expect(tweet.getAuthorId()).toBe(authorId);
			expect(tweet.getContent()).toBe(content);
			expect(tweet.getCreatedAt()).toBe(creationDate);
		});
	});
	describe("When Tweet is invalid", () => {
		it("Then empty id throws error", () => {
			const createTweet = (): Tweet =>
				new Tweet("", "id", "Foo", new Date());
			expect(createTweet).toThrow("Tweet id must be valid");
		});
		it("Then empty author id throws error", () => {
			const createTweet = (): Tweet =>
				new Tweet("id", "", "Foo", new Date());
			expect(createTweet).toThrow("Author id must be valid");
		});
		it("Then empty author id throws error", () => {
			const createTweet = (): Tweet =>
				new Tweet("id", "", "Foo", new Date());
			expect(createTweet).toThrow("Author id must be valid");
		});
		it("Then empty content throws error", () => {
			const createTweet = (): Tweet =>
				new Tweet("id", "authorId", "", new Date());
			expect(createTweet).toThrow(
				"Content must contain between 1 and 280 characters",
			);
		});
		it("Then content with more than 280 throws error", () => {
			const content: string = "a".repeat(281);
			const createTweet = (): Tweet =>
				new Tweet("id", "authorId", content, new Date());
			expect(createTweet).toThrow(
				"Content must contain between 1 and 280 characters",
			);
		});
		it("Then created at is not a valid date and throws error", () => {
			const createTweet = (): Tweet =>
				new Tweet("id", "authorId", "Foo", new Date("foo"));
			expect(createTweet).toThrow("Created at must be a valid date");
		});
	});
});
