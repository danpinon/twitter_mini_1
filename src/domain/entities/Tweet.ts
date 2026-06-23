export default class Tweet {
	constructor(
		private id: string,
		private authorId: string,
		private content: string,
		private createdAt: Date,
	) {
		this.validate();
	}

    public getId(): string {
        return this.id
    }

    public getAuthorId(): string {
        return this.authorId;
    }

    public getContent(): string {
        return this.content;
    }

    public getCreatedAt(): Date {
        return this.createdAt;
    }

    public validate(): void {
        if (!this.isIdValid()) {
            throw new Error("Tweet id must be valid");
        }

        if (!this.isAuthorIdValid()) {
            throw new Error("Author id must be valid");
        }

        if (!this.isContentValid()) {
            throw new Error(
                "Content must contain between 1 and 280 characters",
            );
        }

        if (!this.isCreatedAtValid()) {
            throw new Error("Created at must be a valid date");
        }
    }
	public isContentValid(): boolean {
		const content = this.content.trim();
		return content.length > 0 && this.content.length <= 280;
	}

	public isAuthorIdValid(): boolean {
		const authorId = this.authorId.trim();
		if (authorId.length !== authorId.length) return false;
		if (authorId.length <= 0) return false;
		return true;
	}

	public isIdValid(): boolean {
		const id = this.id.trim();
		return id.length > 0;
	}

	public isCreatedAtValid(): boolean {
		return !isNaN(this.createdAt.getTime());
	}
}
