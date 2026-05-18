import { Actor } from 'apify';
import { PuppeteerCrawler } from 'crawlee';

await Actor.init();

const input = await Actor.getInput();

if (!input || !input.url) {
    throw new Error('Input is missing! Please provide a "url" in your input.');
}

const { url } = input;

const crawler = new PuppeteerCrawler({
    async requestHandler({ page, request }) {

        console.log(`Scraping: ${request.url}`);

        const title = await page.title();
        console.log(`Title found: "${title}"`);

        await Actor.pushData({
            url: request.url,
            title
        });
    }
});

// 4. Run crawler
await crawler.run([url]);

await Actor.exit();