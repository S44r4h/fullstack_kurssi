/* Testaa, että sovellus palauttaa oikean määrän JSON-muotoisia blogeja. */
const assert = require("node:assert");
const { test, after } = require("node:test");
const mongoose = require("mongoose");
const supertest = require("supertest");
const app = require("../app");

const api = supertest(app);

const initialBlogs = [
  {
    id: "6a7ee7b4be0f6c975debf382",
    title: "jajajaj",
    author: "maisa_2",
    url: "hessu.com/joo",
    likes: 100,
    __v: 0,
  },
  {
    id: "6a7ee784be0f6c975debf381",
    title: "lo",
    author: "masia",
    url: "hessu.com",
    likes: 5,
    __v: 0,
  },
  {
    id: "6a7ee8c594ede903061373c3",
    title: "teti",
    author: "maisa_3",
    url: "hessu.com/joo/joo",
    likes: 10,
    __v: 0,
  },
  {
    id: "6b3660a93b84ccbe0c3c098d",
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

test("all blogs has id", async () => {
  const response = await api
    .get("/api/blogs")
    .expect("Content-Type", /application\/json/);
  assert.deepStrictEqual(response.body, initialBlogs);
});

after(async () => {
  await mongoose.connection.close();
});
