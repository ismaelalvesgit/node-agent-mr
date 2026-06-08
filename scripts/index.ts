import { PromptBuilder } from "./builders/prompt";
import { GitProvider } from "./providers/git";
import { OpenAIProvider } from "./providers/openIA";
import { RepoMixProvider } from "./providers/repomix";
import { ReviewContext } from "./types/review";
import fs from 'fs';

const git = new GitProvider();
const repomix = new RepoMixProvider();
const promptBuilder = new PromptBuilder();
const openAI = new OpenAIProvider();
const context: ReviewContext = {
  repositoryName: process.env.REPOSITORY_NAME!,
  defaultBranch: 'main',
  prNumber: Number(
    process.env.PR_NUMBER,
  ),
  prTitle: process.env.PR_TITLE ?? '',
  prDescription: process.env.PR_DESCRIPTION ?? '',
  sourceBranch: process.env.SOURCE_BRANCH ?? '',
  targetBranch: process.env.TARGET_BRANCH ?? '',
  diff: git.getDiff(
    process.env.BASE_SHA!,
    process.env.HEAD_SHA!,
  ),
  projectContext: repomix.generate(),
};

const file = fs.createWriteStream(
    '.artifacts/response.md',
);
setImmediate(async () => {
    const prompt = promptBuilder.build(
        context,
    );
    const review = await openAI.review(
        prompt,
        (chunk) => {
            process.stdout.write(chunk);
            file.write(chunk);
        }
    );
    git.comment(
        process.env.REPOSITORY_OWNER!,
        context.repositoryName,
        context.prNumber,
        review
    );
    console.log('Review result:', review);
})