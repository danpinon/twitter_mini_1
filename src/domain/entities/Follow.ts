export default class Follow {
    private id: string;
	constructor(
		private followeeId: string,
		private followerId: string,
		private createdAt: Date,
	) {
        this.id = this.getFollowerId() + ":" + this.getFolloweeId()
		this.validate();
	}

    public getId(): string {
        return this.id;
    }

	public getFolloweeId(): string {
		return this.followeeId;
	}
	public getFollowerId(): string {
		return this.followerId;
	}
	public getCreatedAt(): Date {
		return this.createdAt;
	}

	public validate(): void {
		if (this.followeeId === this.followerId) {
			throw new Error("Follower and followee cannot be the same user");
		}
		if (!this.isFollowerIdValid()) {
			throw new Error("Follower id must be valid");
		}

		if (!this.isFolloweeIdValid()) {
			throw new Error("Followee id must be valid");
		}

		if (!this.isCreatedAtValid()) {
			throw new Error("Created at must be a valid date");
		}
	}
	public isFollowerIdValid(): boolean {
		const followerId = this.followerId.trim();

		return followerId.length > 0;
	}

	public isFolloweeIdValid(): boolean {
		const followeeId = this.followeeId.trim();

		return followeeId.length > 0;
	}

	public isCreatedAtValid(): boolean {
		return !isNaN(this.createdAt.getTime());
	}
}
