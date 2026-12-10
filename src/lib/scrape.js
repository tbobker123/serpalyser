const wordCount = require('word-count');
const cheerio = require('cheerio');
const axios = require('axios');
const fs = require('fs');
const { resolve } = require('path');
const puppeteer = require('puppeteer');

const log = (text) => {
  console.log(text);
}

let page_wordcount = [];

let all_text;

let keywords = [];

let authority = [];

function appendText(text) {
  // keyword extraction is optional
  if (!process.env.KEYWORDS_API_URL) return Promise.resolve();

  return new Promise((resolve, reject) => {
    try {
      axios
        .post(process.env.KEYWORDS_API_URL, {
          "language": "en",
          "max_ngram_size": 4,
          "deduplication_threshold": 0.3,
          "deduplication_algo": "seqm",
          "number_of_keywords": 6,
          "text": text.trim()
        })
        .then(function (response) {
          //console.log(response);
          resolve(keywords.push(response.data));
          //resolve(response.data);
        })
        .catch(function (error) {
          reject(error);
        });
    } catch (error) {
      reject(error);
    }
  });

}

function scrapePage(organic_results)
{
  // clear out the last report, otherwise its numbers get mixed into this one
  page_wordcount = [];
  keywords.length = 0;
  authority = [];

  return new Promise((resolve, reject) => {

    const report = organic_results;

    try {
      
      const promises = report.map((itemCopy) => {

        return axios.get(itemCopy.link, { validateStatus: null, timeout: 15000 })
          
          .then(async response => {

            const resp = response.data;

            try{
              const html = await getWordCountAndHeading(resp);

              itemCopy.structure = html.structure;
              itemCopy.wordcount = html.wordcount;

              log(itemCopy);

              page_wordcount.push(itemCopy.wordcount);

            } catch (error) {
              itemCopy.structure = "Error:" + error;
              itemCopy.wordcount = "Error:" + error;
            }
            
            let da;

            try {
              da = await domainAuthority(itemCopy.link);
              // Code to handle a successful result (da) goes here
            } catch (error) {
              // Code to handle errors or rejections goes here
              da = error;
            }

            itemCopy.authority = da;

            if (/^(100|\d{1,2})\s*\/\s*(100|\d{1,2})$/.test(itemCopy.authority)) {
              // The format is correct; you can proceed
              let authority_score = itemCopy.authority.split("/");
              authority.push(authority_score[0].trim());
            } else {
              authority.push(0);
            }
          })
          .catch(error => {
              itemCopy.structure = "Error: Structure could not be fetched";
              itemCopy.wordcount = 0;
          });
      });

  
      Promise.all(promises)
          .then(() => resolve(report))
          .catch((error) => reject(error)); 

    } catch (error) {
        reject(error); // your error handling
    }

  });
};

async function getWordCountAndHeading(html)
{

  let text ="";
  
  return new Promise( async (resolve, reject) => {

    try {

      const $ = cheerio.load(html);
      const headingsStructure = [];

      $('h1, h2, h3, h4, p').each((index, element) => {
        const elementText = $(element).text().trim();
        text += " " + elementText;

        if (element.tagName !== 'p') {
          headingsStructure.push(`${element.tagName} - ${elementText}`);
        }
      });

      const wordcount = wordCount(text);

      //log(headingsStructure);

      try{
        await appendText(text);
      } catch (error) {
        log(error)
      }
      
      resolve({
        wordcount: wordcount,
        structure: headingsStructure,
      });


    } catch (error) {
      reject(error);
    }
  });
};

function chunkExtractKeywords(text)
{
  return new Promise( (resolve, reject) => {
    
      const words = all_text.split(' ');
      const maxLength = Math.round(words.length / 10); 
      const pieces = [];

      let currentPiece = '';

      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if ((currentPiece + ' ' + word).length <= maxLength) {
          currentPiece += ' ' + word;
        } else {
          pieces.push(currentPiece.trim());
          currentPiece = word;
        }
      }

      if (currentPiece.trim().length > 0) {
        pieces.push(currentPiece.trim());
      }

      let extract = [];

      try{
          extract = pieces.map(async text => {
            await keywordExtraction(text)
            .then(resp => {
              return resp
            }).catch(error => {
              return error
            });
          })
          resolve(extract);

      } catch ( error ){
        reject({
          error: error
        })
      }

    })

}

function keywordExtraction(text)
{

  return new Promise( async (resolve, reject) => {

    try {

      const lettersOnly = text.replace(/\s\s+/g, ' ').replace(/["']/g, ""); 

      const payload = JSON.stringify({
        "language": "en",
        "max_ngram_size": 4,
        "deduplication_threshold": 0.3,
        "deduplication_algo": "seqm",
        "number_of_keywords": 6,
        "text": lettersOnly
      });
  
      const headers = {
        "Content-Type": "application/json"
      };
  
      const response = await axios.post(process.env.KEYWORDS_API_URL, payload, {
        headers,
        timeout: 60000
      });

        //console.log(response.data.keywords);
  
       resolve(response.data);

    } catch (error) {
      resolve({error: `failed to fetch keywords: ${error}`});
    }
  });
}

async function domainAuthority(url){

  return new Promise( async ( resolve, reject) => {
    try {

      /*
      const browser = await puppeteer.launch({ headless: "new" });
      const page = await browser.newPage();
  
      await page.goto('https://tools.flipsnap.net/tools/domain-authority');
  
      
      await page.type('input[name="site"]', url);
      await Promise.all([
        page.click('button[type="submit"]'),
        page.waitForNavigation()
      ]);
  
      
      const h3Content = await page.$eval('.statistic h3', element => element.textContent.trim());
      await browser.close();
      console.log(h3Content);
    */
      resolve(0);
  
    } catch (error) {
      reject(error);
    }
  })
}

async function openAIsuggestions(keyword){

  const apiKey = process.env.OPENAI_API_KEY;
  const apiUrl = 'https://api.openai.com/v1/chat/completions';
  
  const prompt = `Suggest 40 keyword phrases that are related to "${keyword}". The phrases should be between 2 and 4 words long and be related to the topic and loosely related to the topic as long as it's in the correct context and meaning. No duplication should appear, and be sure to suggest keyword phrases that are likely to be long-tail keywords that can be used in SEO.

                  JSON.stringify([
                    ${Array.from({ length: 20 }, (_, i) => `"keyword${i + 1}"`).join(', ')}
                  ])
                  `;

  return new Promise ( async (resolve, reject) => {

    try {
      const response = await axios.post(apiUrl, {
        model: 'gpt-6-luna',
        messages: [
          { role: 'system', content: 'You are a helpful assistant.' },
          { role: 'user', content: prompt },
        ],
      }, {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      });
  
      // Process the response
      resolve(JSON.parse(response.data.choices[0].message.content));
    } catch (error) {
      reject('Error:');
    }
  })
}

function saveToFile(data, keyword, location, wordcount, ext) 
{

  return new Promise( (resolve, reject) => {

    const filename = keyword.toString().replaceAll(" ", "-") + "_" + location + "_" + wordcount.average + "_" +  wordcount.median + "_" + Date.now().toString();
    const report_json = JSON.stringify(data);

    let file = `./reports/${filename}.${ext}`

    try{

      fs.writeFile(file, report_json, 'utf8', (err) => {
        if (err) {
          reject(err);
        } else {
          resolve(filename)
        }
      });
    } 
    catch (error) {
      reject(error)
    }
    
  })
}

function calculateMedianWithPercentage() {
  return new Promise((resolve, reject) => {
    if (page_wordcount.length === 0) {
      resolve(0); // Return 0 for an empty array
    }

    const filteredNumbers = page_wordcount.filter(num => num !== 0);
    const sortedNumbers = filteredNumbers.sort((a, b) => a - b);

    const middleIndex = Math.floor(sortedNumbers.length / 2);
    let median;

    if (sortedNumbers.length % 2 === 0) {
      // Array length is even, so take the average of the two middle values
      median = (sortedNumbers[middleIndex - 1] + sortedNumbers[middleIndex]) / 2;
    } else {
      // Array length is odd, so the median is the middle value
      median = sortedNumbers[middleIndex];
    }

    const medianWithPercentage = median * 1.2; // Add 20% to the median
    resolve(Math.round(medianWithPercentage));
  });
}

function calculateAverageWithPercentage() {

  return new Promise( (resolve, reject) => {

    if (page_wordcount.length === 0) {
      console.log("Word count is 0");
      resolve(0); // Return 0 for an empty array
    }

    const filteredNumbers = page_wordcount.filter(num => num !== 0);
  
    const sum = filteredNumbers.reduce((accumulator, currentValue) => accumulator + currentValue, 0);
    const average = sum / filteredNumbers.length;
    const averageWithPercentage = average * 1.2; // Add 20% to the average
  
     resolve(Math.round(averageWithPercentage/1));
  });
}

function findLowestNumber() {
  let numbers = authority;

  log("authority scores: " + authority);

  return new Promise((resolve, reject) => {
    if (numbers.length === 0) {
      reject('Empty array, cannot find the lowest number');
    }

    const lowestNumber = Math.min(...numbers);
    resolve(lowestNumber);
  });
}

function findMedian() {

  let numbers = authority;

  return new Promise ((resolve, reject) => {

    const sortedNumbers = numbers.sort((a, b) => a - b);
    const length = sortedNumbers.length;
  
    if (length === 0) {
      reject('Empty array, cannot find median');
    }
  
    const middleIndex = Math.floor(length / 2);
  
    if (length % 2 === 0) {
      // Array length is even
      const median = (sortedNumbers[middleIndex - 1] + sortedNumbers[middleIndex]) / 2;
      resolve(median);
    } else {
      // Array length is odd
      const median = sortedNumbers[middleIndex];
       resolve(median);
    }
  })

}

module.exports = {
  scrapePage,
  getWordCountAndHeading,
  chunkExtractKeywords,
  keywordExtraction,
  saveToFile,
  calculateAverageWithPercentage,
  calculateMedianWithPercentage,
  all_text,
  keywords,
  openAIsuggestions,
  findMedian,
  findLowestNumber
}
