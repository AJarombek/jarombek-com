### Overview

Blog posts and statistics for jarombek.com.  The scripts are in the format of the MongoDB shell, although the website
no longer uses a database.  `website/scripts/generateData.js` runs `loadScripts.js` and converts the content to JSON 
files when the website is built.

To add a post, create a script from `template.js` and load it in `loadScripts.js`.

The scripts in `stats` come from the Language Use tab of my CodeHub spreadsheet.  To update them, export that tab as
CSV and run `node website/scripts/updateStatistics.js <CSV file>`.  Every language with at least 1,000 lines gets a
script, ranked each year against every language in the spreadsheet.  The weekly **jarombek.com Statistics** routine in
[andy-jarombek](https://github.com/AJarombek/andy-jarombek/tree/main/agents/jarombek-com-statistics) does this, then
merges and deploys the change.
