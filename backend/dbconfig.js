import { MongoClient } from "mongodb";

const url = "mongodb+srv://tanuramteke:1234567890@cluster0.ahqdkp6.mongodb.net/?appName=Cluster0"
const dbName = "node-project";
export const collectionName = "todo";
const client = new MongoClient(url)

export const connection = async () => {

    const connect = await client.connect()
    return await connect.db(dbName)

}