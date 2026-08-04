const mongoose = require("mongoose");
mongoose.set("strictQuery", false);

const password = process.argv[2];
const url = `mongodb://saaravillman95_db_user:${password}@ac-v2p6q1v-shard-00-00.slnenwf.mongodb.net:27017,ac-v2p6q1v-shard-00-01.slnenwf.mongodb.net:27017,ac-v2p6q1v-shard-00-02.slnenwf.mongodb.net:27017/puhelinluettelo?ssl=true&replicaSet=atlas-zsjm1e-shard-0&authSource=admin&appName=Cluster0`;

mongoose
  .connect(url, { family: 4 })
  .then((result) => {
    console.log("connected to MongoDB");
  })
  .catch((error) => {
    console.log("error connecting to MongoDB:", error.message);
  });

const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3,
  },
  number: String,
});

personSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Person", personSchema);
