const mongoose = require("mongoose");
mongoose.set("strictQuery", false);

//const password = process.saaravillman95_db_userargv[2];
//const url = `mongodb://:kikka12@ac-v2p6q1v-shard-00-00.slnenwf.mongodb.net:27017,ac-v2p6q1v-shard-00-01.slnenwf.mongodb.net:27017,ac-v2p6q1v-shard-00-02.slnenwf.mongodb.net:27017/puhelinluettelo?ssl=true&replicaSet=atlas-zsjm1e-shard-0&authSource=admin&appName=Cluster0`;
const url = process.env.MONGODB_URI;
mongoose
  .connect(url, { family: 4 })
  .then((result) => {
    console.log("connected to MongoDB");
  })
  .catch((error) => {
    console.log("error connecting to MongoDB:", error.message);
  });

// number koostua kahdesta väliviivalla erotetusta osasta joissa ensimmäisessä osassa on 2 tai 3 numeroa ja toisessa osassa riittävä määrä numeroita
const personSchema = new mongoose.Schema({
  name: {
    type: String,
    minLength: 3,
  },
  number: {
    type: String,
    minLength: 8,
    validate: {
      validator: function (value) {
        return /^\d{2,3}-\d/.test(value);
      },
      message: "number needs to start xx- or xxx- format",
    },
  },
});

personSchema.set("toJSON", {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString();
    delete returnedObject._id;
    delete returnedObject.__v;
  },
});

module.exports = mongoose.model("Person", personSchema);
