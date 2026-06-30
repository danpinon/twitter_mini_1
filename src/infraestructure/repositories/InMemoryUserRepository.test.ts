import { describe, expect, it, beforeEach } from "vitest";

import User from "@domain/entities/User.js";
import InMemoryUserRepository from "./InMemoryUserRepository.js";

describe("InMemoryUserRepository", () => {
	let repository: InMemoryUserRepository;
	beforeEach(() => {
		repository = new InMemoryUserRepository();
	});
	describe("save", () => {
		it("should persist user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);

			expect(await repository.existsByEmail(user.getEmail())).toBe(true);
			expect(await repository.existsByUsername(user.getUsername())).toBe(
				true,
			);
		});
		it("should override user if exists", async () => {
			const user1: User = new User("id", "foo1@foo.com", "foo", "bio");
			const user2: User = new User("id", "foo2@foo.com", "foo", "bio");

			await repository.save(user1);
			await repository.save(user2);

			expect(await repository.findByEmail(user2.getEmail())).toEqual(
				user2,
			);
		});
	});
	describe("delete", () => {
		it("should not persist user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			await repository.delete(user.getId());

			expect(await repository.existsByEmail(user.getEmail())).toBe(false);
			expect(await repository.existsByUsername(user.getUsername())).toBe(
				false,
			);
		});
		it("should not fail when user not found", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await expect(
				repository.delete(user.getId()),
			).resolves.not.toThrow();

			expect(await repository.existsByEmail(user.getEmail())).toBe(false);
			expect(await repository.existsByUsername(user.getUsername())).toBe(
				false,
			);
		});
	});
	describe("findByUsername", () => {
		it("should find the saved user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			expect(await repository.findByUsername(user.getUsername())).toEqual(
				user,
			);
		});
		it("should not find the deleted user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			await repository.delete(user.getId());
			expect(
				await repository.findByUsername(user.getUsername()),
			).not.toEqual(user);
		});
	});
	describe("findByEmail", () => {
		it("should find the saved user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			expect(await repository.findByEmail(user.getEmail())).toEqual(
				user,
			);
		});
		it("should not find the deleted user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			await repository.delete(user.getId());
			expect(
				await repository.findByEmail(user.getEmail()),
			).not.toEqual(user);
		});
	});
    describe("existsByUsername", () => {
		it("should exist the saved user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			expect(await repository.existsByUsername(user.getUsername())).toBe(
				true,
			);
		});
		it("should not exist the deleted user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			await repository.delete(user.getId());
			expect(
				await repository.existsByUsername(user.getUsername()),
			).not.toBe(true);
		});
	});
    describe("existsByEmail", () => {
		it("should exist the saved user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			expect(await repository.existsByEmail(user.getEmail())).toBe(
				true,
			);
		});
		it("should not exist the deleted user", async () => {
			const user: User = new User("id", "foo@foo.com", "foo", "bio");
			await repository.save(user);
			await repository.delete(user.getId());
			expect(
				await repository.existsByEmail(user.getEmail()),
			).not.toBe(true);
		});
	});
});
