import { execSync } from 'node:child_process';

export class RepoMixProvider {
  generate(): string {
    return execSync(
      'npx repomix',
      {
        encoding: 'utf8',
        maxBuffer: 1024 * 1024 * 50,
      },
    );
  }
}