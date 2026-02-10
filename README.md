# CONTACT US

"Contact Us" is Node.js app built with Express for processing and managing feedback forms.
App provides a contacts form template, as well as a simple admin dashboard functionality for viewing and managing the contact form submissions.

## Features

- Contacts form for submissions
- Admin dashboard for viewing and managing the contacts submissions
- Session-based authentication and autorization for admin user
- CSRF attack protection
- CLI admin user setup tool

## Getting Started

1. Clone this repository:

```bash
git clone git@github.com:Taopath/Contact-Us.git
```

2. Install the necessary node modules:

```bash
npm install
```

3. Create and configure your .env (see more on this later):

```bash
touch .env
```

4. Run the admin setup CLI tool:

```bash
npm run setup
```

The CLI tool will prompt you to create an admin user and password 5. Run in dev or production mode:

```bash
npm run dev # development mode
npm run start # production mode
```

## Configuring .env file:

Your .env file will need to contain the following variables, where the files and directories already exist with sample data.

```bash
PORT=3000 #or any other port you wish to run the app on
NODE_ENV=development # or production depending on your usage of the app
PUBLIC_DIR=./public # your public files directory
DATA_DIR=./data # your data directory
REC_FILE=./data/records.json # your file where contact form submissions will be recorded
SEC_FILE=./data/admin.json # file where admin user credential will be stored
SESSION_SECRET= # random secret for session auth security
```

The `SESSION_SECRET` property can be configured with random values running:

```javascript
crypto.randomBytes(32).toString("hex");
```

### Files and directories

Note directories `./public` and `./data` already exist, as well as files `records.json` and `admin.json` prepopulated with sample data for you to test the app. You can delete the files before running the app in production, they will be re-created automatically when necessary.

## License

The project and source code are licensed under MIT License
