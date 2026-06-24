import { MongoClient } from 'mongodb'

type ContactLead = {
  nombre: string
  empresa?: string
  correo: string
  telefono?: string
  mensaje: string
  creadoEn: Date
}

let clientPromise: Promise<MongoClient> | null = null
const fallbackLeads: ContactLead[] = []

async function getMongoClient() {
  const uri = process.env.MONGODB_URI

  if (!uri) {
    return null
  }

  if (!clientPromise) {
    clientPromise = MongoClient.connect(uri)
  }

  return clientPromise
}

export async function saveContactLead(lead: ContactLead) {
  const client = await getMongoClient()

  if (!client) {
    fallbackLeads.push(lead)
    return { storage: 'memory' as const }
  }

  const dbName = process.env.MONGODB_DB || 'innova_im_tech'
  await client.db(dbName).collection<ContactLead>('contactos').insertOne(lead)

  return { storage: 'mongodb' as const }
}

export function getFallbackLeadCount() {
  return fallbackLeads.length
}
