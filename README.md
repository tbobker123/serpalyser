# Serpalyser

Enter a keyword and Serpalyser looks at the top 20 Google results for it, then builds a report to help you write a blog post on the same subject.

![Serpalyser report](public/images/screenshot.png)

## What's in a report

- Average and median word count of the pages that rank
- The headings each page uses
- Related questions and searches from Google
- Keyword ideas from AI
- A button to generate a blog post for the keyword

## Running it

You need Node 18 or above and an API key from [SerpApi](https://serpapi.com). The AI features use [Cloudflare Workers AI](https://dash.cloudflare.com/?to=/:account/ai/workers-ai), which has a free daily allowance. Choose "Use REST API" on that page to get an account ID and API token.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Add your keys to `.env.local`, then open http://localhost:3000

`KEYWORDS_API_URL` is optional. It pointed to a keyword extraction script I hosted myself, without it the report skips the NLP keywords.

## How it works

1. `src/pages/api/serpapi.js` gets the search results from SerpApi
2. `src/lib/scrape.js` fetches each page, counts the words and pulls out the headings
3. The report is saved as a JSON file in `reports/`
4. `src/pages/report.js` loads the file and displays it

## Known issues

- There's no login, so anyone who can reach the app can use your API keys
- Running two reports at the same time can mix up their word counts
