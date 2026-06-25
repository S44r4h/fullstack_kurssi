const mongoose = require("mongoose");

if (process.argv.length < 3) {
  console.log("give password as argument");
  process.exit(1);
}

const password = process.argv[2];

const name = process.argv[3];

const number = process.argv[4];

const url = `mongodb://saaravillman95_db_user:${password}@ac-v2p6q1v-shard-00-00.slnenwf.mongodb.net:27017,ac-v2p6q1v-shard-00-01.slnenwf.mongodb.net:27017,ac-v2p6q1v-shard-00-02.slnenwf.mongodb.net:27017/puhelinluettelo?ssl=true&replicaSet=atlas-zsjm1e-shard-0&authSource=admin&appName=Cluster0`;

mongoose.set("strictQuery", false);
mongoose.connect(url, { family: 4 });

const personSchema = new mongoose.Schema({
  name: String,
  number: String,
});

const Person = mongoose.model("Person", personSchema);

const person = new Person({
  name: name,
  number: number,
});

if (name && number) {
  person.save().then((result) => {
    console.log(`added ${name} number ${number} to phonebook`);
    mongoose.connection.close();
  });
} else {
  Person.find({}).then((persons) => {
    console.log("phonebook:");
    persons.forEach((person) => {
      console.log(`${person.name} ${person.number}`);
    });
    mongoose.connection.close();
  });
}
