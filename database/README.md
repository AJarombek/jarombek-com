### Overview

Blog posts and statistics for jarombek.com.  The scripts are in the format of the MongoDB shell, although the website
no longer uses a database.  `website/scripts/generateData.js` runs `loadScripts.js` and converts the content to JSON 
files when the website is built.

To add a post, create a script from `template.js` and load it in `loadScripts.js`.
