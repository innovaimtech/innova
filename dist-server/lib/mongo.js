import { MongoClient } from 'mongodb';
let clientPromise = null;
const fallbackLeads = [];
async function getMongoClient() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        return null;
    }
    if (!clientPromise) {
        clientPromise = MongoClient.connect(uri);
    }
    return clientPromise;
}
export async function saveContactLead(lead) {
    const client = await getMongoClient();
    if (!client) {
        fallbackLeads.push(lead);
        return { storage: 'memory' };
    }
    const dbName = process.env.MONGODB_DB || 'innova_im_tech';
    await client.db(dbName).collection('contactos').insertOne(lead);
    return { storage: 'mongodb' };
}
export function getFallbackLeadCount() {
    return fallbackLeads.length;
}
