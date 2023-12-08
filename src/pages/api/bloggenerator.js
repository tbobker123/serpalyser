const util = require('util');
const { Remarkable } = require('remarkable');
const md = new Remarkable();
import { Configuration, OpenAIApi } from "openai";
import { title } from 'process';
const configuration = new Configuration({
  apiKey: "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",
});
const openai = new OpenAIApi(configuration);



export default function handler(req, res) {

  const { keyword } = req.query;

  generateBlogPost(keyword)
  .then(response => {
    res.status(200).send(response); 
  })
  .catch(error => {
    res.status(400).json({ error: error.message }); 
  })


}



const getOpenAi = async (prompt) => {
  return new Promise ( async (resolve, reject ) => {

    try {
      const completion = await openai.createChatCompletion({
        model: "gpt-4",
        messages: [{ role: "user", content: prompt }],
      });
      //console.log(completion.data.choices);
      resolve(completion.data.choices[0].message.content);
  
    } catch (error) {
      reject(error);
    }

  })
}

function generateBlogPost(keyword){
  return new Promise( async (resolve, reject) => {

    await getOpenAi(`
      Create a blog post outline about "${keyword}". After each heading, add a short paragraph explaining what information the section should contain to be informative and accurate and interesting. Include a single heading for the section. For example:

      1. This is the heading
      This is a description of the section

      2. This is another heading
      This is a description of the section

      3. This is yet another heading
      This is a description of the section

      No need to add any summary about what you are providing or any text about what you have provided. Just provide the outline and thats it. For example, in a previous response, after the outline this text was given: Please note that this outline is a starting point and can be expanded upon with detailed information, explanations, and supporting evidence in the actual blog post. Don't include any ending summary.  Also make sure to add a Frequently asked questions section at the end.
    `)
    .then(response => {

      if(typeof response === 'undefined'){
        reject("Open AI response is undefined");
      }

      console.log(response);

      const sections = response.split(/\d+\.\s+/).filter(Boolean);

      // Initialize an array to store objects
      const sectionObjects = [];

      // Loop through the sections and create objects
      for (const section of sections) {
        const [title, description] = section.split('\n');
        sectionObjects.push({ title: title, description: description});
      }

      const contentArray = new Array(sections.length); 

      const processSection = async (s, index) => {
        let title = s.title;
        let description = s.description;

        try {
          let sec = await getOpenAi(`
                You are a blogger and are currently writing a blog post about "${keyword}" and need to write a blog post section that is titled "${title}". Use the following points to help write the content of the section: ${description}. The tone should be appropriate for a blog post, but it must be in a natural way. If in doubt, use a more conversational tone in a casual way to make it easier to read.  
      It should be an engaging and interesting blog post section, try to include as much detail as possible and imagine the reader doesn't know anything about the topic. Where appropriate, Use headings, sub headings and lists. Make sure to put very important information in bold. The section should'nt be too long, keep it short and to the point but at the same time, make sure to include all the necessary information. Keep it engaging and interesting and make sure the reader is getting a lot of value and learning. Do not use long words, keep them to normal language and easy for anyone to read and understand. 
      Respond in Markdown format and so use the necessary headings and sub headings in markdown e.g. ## heading 2, ### heading 3 and #### heading 4, as well as lists and number lists in markdown format. Do not use H1 headings. Do not add part of this section thats a conclusion. 
          `);
          contentArray[index] = sec;
        } catch (error) {
          reject(error + " processSection");
        }
      };
    
      Promise.all(sectionObjects.map((s, index) => processSection(s, index)))
      .then(async () => {
        const content = contentArray.join('\n');
        //console.log(content);
        const html = md.render(content);

        const title = await getOpenAi(`generate a blog post title for a blog post about "${keyword}". It should be no longer than 60 characters including spaces and include the keyword "${keyword}".`);

        const keywords = await getOpenAi(`give me a csv list of keywords related to "${keyword}". The list should contain keywords that are no more than 2 words each, but make sure to add keywords of 1 word as well, and also be closely related and also marginally related. The point is to have keywords that can be used to find related content. the csv list should be comma separated and do not use any double quotes`);
        
        const respond = {
          title: title,
          html: html,
          keywords: keywords
        };
        
        resolve(respond);
      })
      .catch((error) => {
        reject('Error processing sections:', error);
      });
      
    })
    .catch(error => {
      reject(error);
    });
  });
}
