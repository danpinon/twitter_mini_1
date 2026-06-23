import { describe, expect, it } from "vitest";
import User from "./User.js";
import { randomUUID } from "node:crypto";

describe("User", () => {
	describe("When User created", () => {
		it("Then initial values are valid", () => {
			const id = randomUUID(),
				email = "foo@foo.com",
				username = "foo",
				bio = "foofoo";

			const user: User = new User(id, email, username, bio);
			expect(user.getId()).toBe(id);
			expect(user.getEmail()).toBe(email);
			expect(user.getUsername()).toBe(username);
			expect(user.getBio()).toBe(bio);
		});
		it("Then initial valid values not throw", () => {
			const id = randomUUID(),
				email = "foo@foo.com",
				username = "foo",
				bio = "foofoo";
			const createUser = (): User => new User(id, email, username, bio);
			expect(createUser).not.toThrow();
		});
        it("Then email with symbols not throws error", () => {
			const createUser = (): User =>
				new User("id", "f$$@f$$.com", "f00", "bio");

			expect(createUser).not.toThrow();
		});
        it("Then email with numbers not throws error", () => {
			const createUser = (): User =>
				new User("id", "f00@foo.com", "f00", "bio");

			expect(createUser).not.toThrow();
		});
        it("Then username with numbers not throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "f00", "bio");

			expect(createUser).not.toThrow();
		});
        it("Then empty bio not throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "foo", "");

			expect(createUser).not.toThrow();
		});
	});
	describe("When User is invalid", () => {
		it("Then id throws error", () => {
			const createUser = (): User =>
				new User("", "foo@foo.com", "foo", "bio");

			expect(createUser).toThrow("User id must be a valid UUID");
		});
		it("Then email without @ throws error", () => {
			const createUser = (): User =>
				new User("id", "foo.com", "foo", "bio");

			expect(createUser).toThrow("Email must be valid");
		});
		it("Then email without top level domail throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo", "foo", "bio");

			expect(createUser).toThrow("Email must be valid");
		});
		it("Then email without username throws error", () => {
			const createUser = (): User =>
				new User("id", "@foo.com", "foo", "bio");

			expect(createUser).toThrow("Email must be valid");
		});
		it("Then empty username throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "", "bio");

			expect(createUser).toThrow(
				"Username must contain only letters, numbers or underscores and be between 3 and 20 characters",
			);
		});
		it("Then username with length 1 throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "f", "bio");

			expect(createUser).toThrow(
				"Username must contain only letters, numbers or underscores and be between 3 and 20 characters",
			);
		});
		it("Then username with length 21 throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "f".repeat(21), "bio");

			expect(createUser).toThrow(
				"Username must contain only letters, numbers or underscores and be between 3 and 20 characters",
			);
		});
		it("Then username with symbols throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "f@$$$", "bio");

			expect(createUser).toThrow(
				"Username must contain only letters, numbers or underscores and be between 3 and 20 characters",
			);
		});
		it("Then bio with 161 length throws error", () => {
			const createUser = (): User =>
				new User("id", "foo@foo.com", "foo", "b".repeat(161));

			expect(createUser).toThrow(
				"Bio cannot exceed 160 characters",
			);
		});
	});
});
