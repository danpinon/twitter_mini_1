import { describe, expect, it, beforeEach } from "vitest";

import Follow from "@domain/entities/Follow.js";
import InMemoryFollowRepository from "./InMemoryFollowRepository.js";

describe("InMemoryTweetRepository", () => {
	let repository: InMemoryFollowRepository;
	beforeEach(() => {
		repository = new InMemoryFollowRepository();
	});
	describe("save", () => {
		it("should persist follow", async () => {
			const follow: Follow = new Follow(
				"followeeId",
				"followerId",
				new Date(),
			);
			await repository.save(follow);
			expect(await repository.exists(follow.getId())).toBe(true);
		});
		it("should have one follower", async () => {
			const follow: Follow = new Follow(
				"followeeId",
				"followerId",
				new Date(),
			);
			await repository.save(follow);
			expect(
				await repository.findFollowersOf(follow.getFolloweeId()),
			).toStrictEqual(["followerId"]);
		});
	});
	describe("delete", () => {
		it("should not persist follow", async () => {
			const follow: Follow = new Follow(
				"followeeId",
				"followerId",
				new Date(),
			);
			await repository.save(follow);
			await repository.delete(follow.getId());
			expect(await repository.exists(follow.getId())).toBe(false);
		});
	});
	describe("exists", () => {
		it("should find saved follow", async () => {
			const follow: Follow = new Follow(
				"followeeId",
				"followerId",
				new Date(),
			);
			await repository.save(follow);
			expect(await repository.exists(follow.getId())).toBe(true);
		});
		it("should not find not saved follow", async () => {
			const follow: Follow = new Follow(
				"followeeId",
				"followerId",
				new Date(),
			);
			expect(await repository.exists(follow.getId())).toBe(false);
		});
	});
	describe("findFollowersOf", () => {
		it("should find one saved follower", async () => {
			const followedId = "user_to_be_followed";
			const followerId = "user_who_follows";

			const follow = new Follow(followedId, followerId, new Date());
			await repository.save(follow);

			const followers = await repository.findFollowersOf(followedId);

			expect(followers).toStrictEqual([followerId]);
		});
		it("should find multiple followee_2 followers", async () => {
			const targetUser = "target_user";
			const otherUser = "unrelated_user";

			const f1 = new Follow(otherUser, "follower_a", new Date());
			const f2 = new Follow(targetUser, "follower_b", new Date());
			const f3 = new Follow(targetUser, "follower_c", new Date());

			await repository.save(f1);
			await repository.save(f2);
			await repository.save(f3);

			const followers = await repository.findFollowersOf(targetUser);

			expect(followers).toHaveLength(2);
			expect(followers).toContain("follower_b");
			expect(followers).toContain("follower_c");
			expect(followers).not.toContain("follower_a");
		});
		it("should find multiple saved followers", async () => {
			const targetUser = "target_user";
			const unrelatedUser = "other_user";

			const followers = ["follower_1", "follower_2", "follower_3"];

			for (const followerId of followers) {
				await repository.save(
					new Follow(targetUser, followerId, new Date()),
				);
			}

			await repository.save(
				new Follow(unrelatedUser, "intruder_follower", new Date()),
			);

			const result = await repository.findFollowersOf(targetUser);

			expect(result).toHaveLength(3);
			expect(result).toEqual(expect.arrayContaining(followers));
			expect(result).not.toContain("intruder_follower");
		});
	});
	describe("findFollowingsOf", () => {
		it("should find one saved following", async () => {
			const follow: Follow = new Follow(
				"followeeId",
				"followerId",
				new Date(),
			);
			await repository.save(follow);
			expect(
				await repository.findFollowingOf(follow.getFollowerId()),
			).toStrictEqual(["followeeId"]);
		});
		it("should find multiple followee_2 followings", async () => {
			const followerId = "user_who_follows";

			const follow1 = new Follow("other_user_1", followerId, new Date());
			const follow2 = new Follow("other_user_2", followerId, new Date());
			const follow3 = new Follow(
				"unrelated_user",
				"different_follower",
				new Date(),
			);

			await repository.save(follow1);
			await repository.save(follow2);
			await repository.save(follow3);

			const result = await repository.findFollowingOf(followerId);

			expect(result).toHaveLength(2);
			expect(result).toContain("other_user_1");
			expect(result).toContain("other_user_2");
		});
	});
});
