export interface ReviewContext {
  repositoryName: string;
  defaultBranch: string;
  prNumber: number;
  prTitle: string;
  prDescription: string;
  sourceBranch: string;
  targetBranch: string;
  diff: string;
  projectContext: string;
}