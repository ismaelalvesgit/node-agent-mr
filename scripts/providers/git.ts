import { execSync } from 'node:child_process';
import { Octokit } from '@octokit/rest';

export class GitProvider {
  private readonly client =
    new Octokit({
      auth: process.env.GITHUB_TOKEN,
    });

  getDiff(base: string, head: string): string {
    return execSync(
      `git diff ${base} ${head}`,
      {
        encoding: 'utf8',
        maxBuffer: 1024 * 1024 * 20,
      },
    );
  }

  async comment(
    owner: string,
    repo: string,
    prNumber: number,
    body: string,
  ) {
    await this.client.issues.createComment({
      owner,
      repo,
      issue_number: prNumber,
      body,
    });
  }
}