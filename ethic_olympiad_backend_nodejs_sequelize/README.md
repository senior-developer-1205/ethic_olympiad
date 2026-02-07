

## Getting Started

### Prerequisites

- Ensure you have Node.js and NPM installed on your machine. If not, you can download and install them from [here](https://nodejs.org/).

### Setup & Installation

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/vasmov/ethics-olympiad-be.git
   ```

2. **Install Dependencies:**
   ```bash
   npm install
   ```

### Running the Application

  To run the backend server in root of project:


```
   npm start
   node .
   ```


### Database Access


Data table found in models folder

### Sequelize and Migrations

Setup sequelize:

```
npm install sequelize
npm install --save sequelize-cli
npx sequelize-cli init
```

Create model with sequelize

```
npx sequelize-cli model:generate --name User --attributes firstName:string,lastName:string,email:string
```

Run migration

```
npx sequelize-cli db:migrate
```

Revert migrattion

```
npx sequelize-cli db:migrate:undo:all
```
or
```
npx sequelize-cli db:migrate:undo:all --to XXXXXXXXXXXXXX-create-posts.js
```

### Seeder

Create seeder

```
npx sequelize-cli seed:generate --name [seeder-name]
```

Run seeder

```
npx sequelize-cli db:seed:all
```
or 
```
npx sequelize-cli db:seed:[seeder-name]
```

Revert seeder

```
npx sequelize-cli db:seed:undo:all
```


### Environment Variables

Sensitive data and secrets are stored in the `.ENV` file. Ensure you have the correct values set up before running the application.

