import { describe, expect, it } from "vitest";
import Follow from "./Follow.js";
import { randomUUID } from "node:crypto";

describe("Follow", () => {
	describe("When Follow created", () => {
		it("Then initial values are valid", () => {
			const id = randomUUID(), 
                followeeId: string = randomUUID(),
				followerId: string = randomUUID(),
				createdAt: Date = new Date();

			const follow: Follow = new Follow(
				followeeId,
				followerId,
				createdAt,
			);
			expect(follow.getFolloweeId()).toBe(followeeId);
			expect(follow.getFollowerId()).toBe(followerId);
			expect(follow.getCreatedAt()).toBe(createdAt);
		});
	});
	describe("When Follow is invalid", () => {
		it("Then followeeId equal to followerId throws error", () => {
			const createFollow = (): Follow =>
				new Follow("followerId", "followerId", new Date());

			expect(createFollow).toThrow(
				"Follower and followee cannot be the same user",
			);
		});
		it("Then empty followeeId throws error", () => {
			const createFollow = (): Follow =>
				new Follow("", "followerId", new Date());

			expect(createFollow).toThrow(
				"Followee id must be valid",
			);
		});
		it("Then empty followerId throws error", () => {
			const createFollow = (): Follow =>
				new Follow("followeeId", "", new Date());

			expect(createFollow).toThrow(
				"Follower id must be valid",
			);
		});
		it("Then invalid date throws error", () => {
			const createFollow = (): Follow =>
				new Follow("followeeId", "followerId", new Date("foo"));

			expect(createFollow).toThrow(
				"Created at must be a valid date",
			);
		});
	});
});
