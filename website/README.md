### Overview

Contains code for my personal website [jarombek.com](https://jarombek.com).  The website is a
static React application hosted on S3 and CloudFront.  Blog posts and statistics are JSON files, which 
`scripts/generateData.js` creates from the scripts in the `database` directory when the website is built.

### Commands

**Make commands**

```bash
# Install NVM & Proper Node.js Version
make prereqs

# Install Dependencies
make install

# Run the Website Locally
make run

# Build and Deploy the Website (requires AWS credentials and an initialized infra/app Terraform module)
make deploy

# Or build and deploy it from GitHub Actions, from the main branch
gh workflow run deploy-website.yaml
```

**Start the Development Server Locally**

```bash
nvm use 24

# Install Dependencies
yarn

# Start the development server
yarn start
```

**Run Cypress E2E Tests Locally**

As a prerequisite for running end-to-end tests, make sure the server is running.

```bash
nvm use 24
yarn cy:open
```

**Run the Smoke Test**

Checks that [jarombek.com](https://jarombek.com) works.  It also runs after each deploy and once a day in GitHub Actions.

```bash
nvm use 24
yarn test:smoke
```

**Run GitHub Actions Locally**

```bash
# Install the act CLI
brew install act

# Run a specific GitHub Actions workflow
act -W '.github/workflows/e2e-tests.yaml'
```

### Files

| Filename                | Description                                                            |
|-------------------------|------------------------------------------------------------------------|
| `.github`               | GitHub Actions for CI/CD pipelines.                                    |
| `cypress`               | Cypress e2e test code.                                                 |
| `mocks`                 | Mocks for Jest unit testing.                                           |
| `scripts`               | Generates the static blog post and statistics data.                    |
| `src`                   | Application source code.                                               |
| `test`                  | Jest test code.                                                        |
| `.babelrc`              | Configuration for Babel.                                               |
| `.eslintrc.js`          | Configuration for ESLint.                                              |
| `.prettierignore`       | File patterns for the Prettier code formatter to ignore.               |
| `.prettierrc`           | Prettier code formatter configuration.                                 |
| `cypress.config.js`     | Configuration for Cypress e2e tests.                                   |
| `jest.client-config.js` | Jest unit testing configuration for the client side code.              |
| `LICENSE.md`            | MIT License for the repository.                                        |
| `Makefile`              | Make commands for the application.                                     |
| `package.json`          | Entry point for the npm application.  Contains dependency definitions. |
| `webpack.config.js`     | Main webpack configuration file.                                       |
| `webpack.parts.js`      | Smaller webpack parts to combine with the main configuration.          |
| `yarn.lock`             | Where Yarn stores the versions of each dependency.                     |

