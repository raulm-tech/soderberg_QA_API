export class UserBuilder {
  private user: { name?: string; job?: string } = {};

  withName(name: string) {
    this.user.name = name;
    return this;
  }

  withJob(job: string) {
    this.user.job = job;
    return this;
  }

  empty() {
    this.user = {};
    return this;
  }

  build() {
    return { ...this.user };
  }
}
