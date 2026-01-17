const express = require('express');
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const cors = require('cors');
require('dotenv').config();

// MongoDB URI
const uri = `mongodb+srv://${process.env.DB_USERNAME}:${process.env.DB_PASSWORD}@cluster0.7eiaaun.mongodb.net/?appName=Cluster0`;

const app = express();
app.use(cors());
app.use(express.json());
const port = 5000;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // await client.connect();
    const productCollection = client.db("green-db").collection("products");

    app.get('/api/trees', async (req, res) => {
      const products = await productCollection.find({}).toArray();
      res.send(products);
    });

    app.get('/api/trees/:id', async (req, res) => {
      const id = req.params.id;
      const product = await productCollection.findOne({ _id: new ObjectId(id) });
      res.send(product);
    });

    app.post('/api/trees', async (req, res) => {
      try {
        const newProduct = req.body;
        if (!newProduct || Object.keys(newProduct).length === 0) {
          return res.status(400).send({ message: "No data received" });
        }
        const result = await productCollection.insertOne(newProduct);
        console.log("Product Inserted:", result);
        res.status(201).send(result);
      } catch (error) {
        console.error("Post Error:", error);
        res.status(500).send({ message: "Internal Server Error", error: error.message });
      }
    });

    // await client.db("admin").command({ ping: 1 });
    // console.log("Pinged your deployment. Successfully connected to MongoDB!");
    
  } catch (err) {
    console.error(err);
  }
}

run().catch(console.dir);

// Start server
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
