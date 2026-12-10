import { Remarkable } from 'remarkable';
import { askAi, askAiForList } from '../../lib/ai';

const md = new Remarkable();

export default async function handler(req, res) {
  try {
    res.status(200).json(await generateBlogPost(req.query.keyword));
  } catch (error) {
    console.error(error.message);
    res.status(400).json({ error: error.message });
  }
}

async function generateBlogPost(keyword) {
  const outline = await askAiForList(`
      Create a blog post outline about "${keyword}". Each section needs a heading, and a short paragraph explaining what information the section should contain to be informative and accurate and interesting. Make sure to add a Frequently asked questions section at the end.

      Respond with only a JSON array, for example:
      [{"title": "This is the heading", "description": "This is a description of the section"}]
  `);

  const sections = await Promise.all(outline.map((section) => askAi(`
      You are a blogger and are currently writing a blog post about "${keyword}" and need to write a blog post section that is titled "${section.title}". Use the following points to help write the content of the section: ${section.description}. The tone should be appropriate for a blog post, but it must be in a natural way. If in doubt, use a more conversational tone in a casual way to make it easier to read.
      It should be an engaging and interesting blog post section, try to include as much detail as possible and imagine the reader doesn't know anything about the topic. Where appropriate, Use headings, sub headings and lists. Make sure to put very important information in bold. The section should'nt be too long, keep it short and to the point but at the same time, make sure to include all the necessary information. Keep it engaging and interesting and make sure the reader is getting a lot of value and learning. Do not use long words, keep them to normal language and easy for anyone to read and understand.
      Respond in Markdown format and so use the necessary headings and sub headings in markdown e.g. ## heading 2, ### heading 3 and #### heading 4, as well as lists and number lists in markdown format. Do not use H1 headings. Do not add part of this section thats a conclusion.
  `)));

  const [title, keywords] = await Promise.all([
    askAi(`generate a blog post title for a blog post about "${keyword}". It should be no longer than 60 characters including spaces and include the keyword "${keyword}".`),
    askAi(`give me a csv list of keywords related to "${keyword}". The list should contain keywords that are no more than 2 words each, but make sure to add keywords of 1 word as well, and also be closely related and also marginally related. The point is to have keywords that can be used to find related content. the csv list should be comma separated and do not use any double quotes`),
  ]);

  return {
    title,
    html: md.render(sections.join('\n\n')),
    keywords,
  };
}
