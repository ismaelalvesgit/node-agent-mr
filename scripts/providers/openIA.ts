import OpenAI from 'openai';

export class OpenAIProvider {
  private readonly client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });

  async review(
    prompt: string,
    onChunk: (chunk: string) => void,
  ): Promise<string> {
    const stream = await this.client.responses.create({
      model: 'gpt-5',
      input: prompt,
      stream: true,
    });

    let output = '';

    for await (const event of stream) {
      if (
        event.type ===
        'response.output_text.delta'
      ) {
        output += event.delta;
        onChunk?.(event.delta);
      }
    }

    return output;
  }
}