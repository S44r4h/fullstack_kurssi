const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const Person = require("./models/person");
const app = express();

morgan.token("body", (request) => {
  return JSON.stringify(request.body);
});

app.use(
  morgan(
    ":method :url :status :res[content-length] - :response-time ms  :body",
  ),
);

app.use(cors());
app.use(express.static("dist"));
app.use(express.json());

let phoneNumbers = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
];

app.get("/api/persons", (request, response) => {
  console.log(Person);
  Person.find({}).then((person) => {
    response.json(person);
  });

  //response.json(phoneNumbers);
});

app.get("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const person = phoneNumbers.find((person) => person.id == id);
  if (person) {
    response.json(person);
  } else {
    response.status(404).end();
  }
});

app.delete("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  phoneNumbers = phoneNumbers.filter((person) => person.id !== id);
  response.status(204).end();
});

app.post("/api/persons", (request, response) => {
  const body = request.body;

  if (!body.name) {
    return response.status(400).json({
      error: "name is missing",
    });
  } else if (!body.number) {
    return response.status(400).json({
      error: "number  is missing",
    });
    //} else if (phoneNumbers.find((e) => e.name === body.name)) {
    //  return response.status(400).json({
    //    error: "name must be unique",
    //  });
  } else {
    console.log(request.body);

    const person = new Person({
      name: body.name,
      number: body.number,
    });
    //person.id = String(Math.floor(Math.random() * 100));
    person.save().then((result) => {
      console.log(`added ${result.name} number ${result.number} to phonebook`);
      return response.json(person);
    });
  }
});

app.get("/info", (request, response) => {
  const date = new Date();

  response.send(
    `<p>Phonebook has info for ${phoneNumbers.length} people</p> <p>${date}</p>`,
  );
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
