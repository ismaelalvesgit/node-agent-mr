import fs from 'node:fs';
import { ReviewContext } from '../types/review';

export class PromptBuilder {
  build(context: ReviewContext): string {
    let template = fs.readFileSync(
      'scripts/templates/prompt.toml',
      'utf8',
    );

    if(!template) {
      template = process.env.PROMPT_TEMPLATE || '';
      if(template.length === 0) {
        throw new Error('Prompt template not found in file system or environment variable.');
      }
    }

    return template
      .replace(
        '{{REPOSITORY_NAME}}',
        context.repositoryName,
      )
      .replace(
        '{{DEFAULT_BRANCH}}',
        context.defaultBranch,
      )
      .replace(
        '{{PR_NUMBER}}',
        String(context.prNumber),
      )
      .replace(
        '{{PR_TITLE}}',
        context.prTitle,
      )
      .replace(
        '{{PR_DESCRIPTION}}',
        context.prDescription,
      )
      .replace(
        '{{SOURCE_BRANCH}}',
        context.sourceBranch,
      )
      .replace(
        '{{TARGET_BRANCH}}',
        context.targetBranch,
      )
      .replace(
        '{{PROJECT_CONTEXT}}',
        context.projectContext,
      )
      .replace(
        '{{DIFF}}',
        context.diff,
      );
  }
}