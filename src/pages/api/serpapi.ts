import { suggestKeywords } from '../../lib/ai';
const axios = require('axios');
const fs = require('fs');
const scrape = require('../../lib/scrape');

let report: any = {};
report.results;
report.recommended = 0;
report.keywords = [];

const log = (text) => {
  console.log(text);
}

export default async function handler(req, res) {

  const startTime = Date.now(); 

  if(req.method === 'POST')
  {
    const { keyword, location, results } = req.body;

    const params = {
      engine: "google",
      q: keyword,
      gl: location,
      num: results,
      api_key: process.env.SERPAPI_KEY
    };


     // validateStatus null so a bad key or used up quota doesn't crash the server
     await axios.get("https://serpapi.com/search.json", { params, validateStatus: null }).then(async ({ data }) =>
     {
        log("starting report");

        if (!data.organic_results) {
          return res.status(500).json({ error: data.error || "No search results" });
        }

        
        const scraped = await scrape.scrapePage(data.organic_results);

        log("Start scraped page..");
        data.organic_results = scraped;
        log("Scraped page");

        log("Start getting word counts");
        let recommended_word_length_average = await scrape.calculateAverageWithPercentage();
        let recommended_word_length_median = await scrape.calculateMedianWithPercentage();
        log("Fetched word counts");

        log("Fetch domain authorities");
        let median_authority_score;
        await scrape.findLowestNumber()
        .then(r => {
          median_authority_score = r;
        })
        .catch(error => {
          median_authority_score = error;
        });
        
        
        log("Got domain authorities");

        log("Assign values to the custom data");
        data.recommended = {
          average: recommended_word_length_average,
          median: recommended_word_length_median
        }
         
        data.authority = median_authority_score;
        data.location = location;

        log("Process keywords");

        /**
         * flatten keywords
         */
        data.keywords = [];

        if(scrape.keywords.length > 1){
          const flattenedArray = scrape.keywords.flat();
          // Create a set of unique keywords
          const uniqueKeywordsSet = new Set<string>(flattenedArray.map(obj => obj.keyword));
          // Convert the set back to an array
          const filteredKeywordsArray = Array.from(uniqueKeywordsSet).filter(keyword => keyword.split(' ').length > 1);

          data.keywords = filteredKeywordsArray;
        }

        // the report is still useful without these, so carry on if they fail
        data.aikeywords = await suggestKeywords(keyword).catch(error => {
          log("No AI keywords: " + error.message);
          return [];
        });

        log("Save file to disc");

        scrape.saveToFile(data, keyword, location, data.recommended, 'json')
        .then(file => {
          const filename = file;
          res.status(200).json({
            link: filename
          });
        }).catch( error => {
          const endTime = Date.now(); // Record end time
          data.processingTime = (endTime - startTime) / 1000; 
          res.status(500).json({ error: "Could not save report" });
        })
    }).catch(error => {
      log(error);
      res.status(500).json({ error: "Something went wrong generating the report" });
    });
  }
}


process.on('unhandledRejection', (error, p) => {
  console.log('=== UNHANDLED REJECTION ===');
  console.log(error);
});
