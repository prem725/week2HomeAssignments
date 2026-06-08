//Learn how to automate basic navigation into two different websites (Red Bus and Flipkart) 
//in two separate browser instances (Edge and Firefox) using Playwright. 

import test,{chromium,firefox} from "@playwright/test"

test("Automating Red Bus  in Edge broswer",async()=>
{
    //Choosed msedge browser instance
   const edgeBrowser = await chromium.launch({headless:false, channel:'msedge'})
    // Create a new incognito edgeBrowser context.
   const msedgeContext = await edgeBrowser.newContext()
    // Create a new page in a pristine context.
   const msegdepage = await msedgeContext.newPage()
    //loads red bus website
   msegdepage.goto("https://www.redbus.in")
    //prints title and url of the page
   console.log("Title of the page is : "+await msegdepage.title())
   console.log("URL of the page is : "+await msegdepage.url())

})

test("Automating Flipkart in Firefox broswer",async()=>
{
    //Choosed firefox browser instance
   const firefoxBrowser = await firefox.launch({headless:false, channel:'firefox'})
     // Create a new incognito browser context.
   const firefoxBrowsercontext = await firefoxBrowser.newContext()
    // Create a new page in a pristine context.
   const firefoxBrowsercontextpage = await firefoxBrowsercontext.newPage()
     //loads red bus website
   await firefoxBrowsercontextpage.goto("https://www.flipkart.com")
       //prints title and url of the page
   console.log("Title of the page is : "+await firefoxBrowsercontextpage.title())
   console.log("URL of the page is : "+await firefoxBrowsercontextpage.url())

})