/**
 * Random Joke Generator
 * Uses the Official Joke API (https://official-joke-api.appspot.com)
 */

const https = require('https');

/**
 * Fetch a random joke from the Official Joke API
 * @returns {Promise<Object>} Joke object with setup and punchline
 */
function getRandomJoke() {
  return new Promise((resolve, reject) => {
    const url = 'https://official-joke-api.appspot.com/random_joke';

    https.get(url, (res) => {
      let data = '';

      // Accumulate data chunks
      res.on('data', (chunk) => {
        data += chunk;
      });

      // Parse and resolve when complete
      res.on('end', () => {
        try {
          const joke = JSON.parse(data);
          resolve(joke);
        } catch (error) {
          reject(new Error('Failed to parse joke response'));
        }
      });
    }).on('error', (error) => {
      reject(new Error(`API request failed: ${error.message}`));
    });
  });
}

/**
 * Fetch a joke of a specific type
 * @param {string} type - Joke type: 'general', 'knock-knock', or 'programming'
 * @returns {Promise<Object>} Joke object
 */
function getJokeByType(type) {
  return new Promise((resolve, reject) => {
    const validTypes = ['general', 'knock-knock', 'programming'];
    
    if (!validTypes.includes(type)) {
      reject(new Error(`Invalid joke type. Must be one of: ${validTypes.join(', ')}`));
      return;
    }

    const url = `https://official-joke-api.appspot.com/jokes/${type}/random`;

    https.get(url, (res) => {
      let data = '';

      res.on('data', (chunk) => {
        data += chunk;
      });

      res.on('end', () => {
        try {
          const joke = JSON.parse(data);
          resolve(Array.isArray(joke) ? joke[0] : joke);
        } catch (error) {
          reject(new Error('Failed to parse joke response'));
        }
      });
    }).on('error', (error) => {
      reject(new Error(`API request failed: ${error.message}`));
    });
  });
}

/**
 * Display a joke in a formatted way
 * @param {Object} joke - Joke object with setup and punchline
 */
function displayJoke(joke) {
  console.log('\n😄 Here\'s a joke for you:\n');
  console.log(`Setup: ${joke.setup}`);
  console.log(`Punchline: ${joke.punchline}\n`);
}

/**
 * Main function to demonstrate the joke generator
 */
async function main() {
  try {
    console.log('🤖 Random Joke Generator\n');

    // Get a random joke
    console.log('Fetching a random joke...');
    const randomJoke = await getRandomJoke();
    displayJoke(randomJoke);

    // Get a programming joke
    console.log('Fetching a programming joke...');
    const programmingJoke = await getJokeByType('programming');
    displayJoke(programmingJoke);

    // Get a knock-knock joke
    console.log('Fetching a knock-knock joke...');
    const knockKnockJoke = await getJokeByType('knock-knock');
    displayJoke(knockKnockJoke);

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

// Export functions for use as a module
module.exports = {
  getRandomJoke,
  getJokeByType,
  displayJoke
};
