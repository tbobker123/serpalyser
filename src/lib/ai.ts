import axios from 'axios';

// Cloudflare retires models from time to time, current list:
// https://developers.cloudflare.com/workers-ai/models/
const MODEL = '@cf/google/gemma-4-26b-a4b-it';

// some models stop at 256 tokens by default, which cuts blog sections short
const MAX_TOKENS = 4096;

const MAX_ATTEMPTS = 3;

// https://developers.cloudflare.com/workers-ai/platform/errors/
const DAILY_LIMIT_REACHED = 3036;
const OUT_OF_CAPACITY = 3040;

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function askAi(prompt: string): Promise<string> {
  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
  const token = process.env.CLOUDFLARE_API_TOKEN;

  if (!accountId || !token) {
    throw new Error('Add CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN to .env.local to use the AI features');
  }

  for (let attempt = 1; ; attempt++) {
    const { status, data } = await axios.post(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/v1/chat/completions`,
      {
        model: MODEL,
        messages: [{ role: 'user', content: prompt }],
        max_tokens: MAX_TOKENS,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 120000,
        validateStatus: null,
      }
    );

    if (status === 200) {
      const content = data.choices?.[0]?.message?.content;
      if (!content) {
        throw new Error('Cloudflare AI sent back an empty response');
      }
      return content;
    }

    const error = data?.errors?.[0] || data?.error;
    const code = Number(error?.code);

    if (code === OUT_OF_CAPACITY && attempt < MAX_ATTEMPTS) {
      await wait(attempt * 2000);
      continue;
    }

    if (code === DAILY_LIMIT_REACHED) {
      throw new Error("You've used today's free Cloudflare AI allowance, it resets at midnight UTC");
    }

    if (status === 401 || status === 403) {
      throw new Error(`Cloudflare rejected the request, check your account ID and API token (${error?.message || status})`);
    }

    throw new Error(`Cloudflare AI error: ${error?.message || status}`);
  }
}

// for prompts that ask for a JSON array, models often wrap it in extra text or a code block
export async function askAiForList(prompt: string): Promise<any[]> {
  const response = await askAi(prompt);
  const json = response.slice(response.indexOf('['), response.lastIndexOf(']') + 1);

  try {
    return JSON.parse(json);
  } catch {
    throw new Error("Cloudflare AI didn't send back a valid list, please try again");
  }
}

export function suggestKeywords(keyword: string): Promise<string[]> {
  return askAiForList(`Suggest 40 keyword phrases that are related to "${keyword}". The phrases should be between 2 and 4 words long and be related to the topic and loosely related to the topic as long as it's in the correct context and meaning. No duplication should appear, and be sure to suggest keyword phrases that are likely to be long-tail keywords that can be used in SEO.

Respond with only a JSON array of strings, for example ["keyword one", "keyword two"]`);
}
