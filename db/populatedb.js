#! /usr/bin/env node
import { Client } from "pg";

const SQL = `
CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    textMessage VARCHAR(256),
    userName VARCHAR(128),
    dateAdded TIMESTAMP WITH TIME ZONE DEFAULT now()
);

INSERT INTO messages(textMessage,userName) VALUES ('Hello All Cats','Mikay');
`;

const main = async () => {
  console.log("Seeding...");
  const client = new Client({ connectionString: process.argv[2] });
  await client.connect();
  await client.query(SQL);
  await client.end();
  console.log("Done");
};

main();
