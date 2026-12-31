/* Testaa, että sovellus palauttaa oikean määrän JSON-muotoisia blogeja. */
const assert = require("node:assert");
const { test, after } = require("node:test");
const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../app");

const api = supertest(app);

const initialBlogs = [
  {
    title: "jajajaj",
    author: "maisa_2",
    url: "hessu.com/joo",
    likes: 100,
    __v: 0,
  },
  {
    title: "lo",
    author: "masia",
    url: "hessu.com",
    likes: 5,
    __v: 0,
  },
  {
    title: "teti",
    author: "maisa_3",
    url: "hessu.com/joo/joo",
    likes: 10,
    __v: 0,
  },
  {
    title: "jajajaj",
    author: "maisa_2",
    url: "hessu.com/joo",
    likes: 100,
    __v: 0,
  },
];

test("all blogs are returned and json format", async () => {
  const response = await api
    .get("/api/blogs")
    .expect("Content-Type", /application\/json/);
  assert.strictEqual(response.body.length, initialBlogs.length);
});

after(async () => {
  await mongoose.connection.close();
});
