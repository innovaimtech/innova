import { Router, type Request, type Response } from 'express'
import { getFallbackLeadCount, saveContactLead } from '../lib/mongo.js'

type ContactBody = {
  nombre?: string
  empresa?: string
  correo?: string
  telefono?: string
  mensaje?: string
}

const router = Router()

router.post('/', async (req: Request<unknown, unknown, ContactBody>, res: Response): Promise<void> => {
  const { nombre, empresa, correo, telefono, mensaje } = req.body

  if (!nombre || !correo || !mensaje) {
    res.status(400).json({
      ok: false,
      mensaje: 'Debes completar nombre, correo y mensaje.',
    })
    return
  }

  const result = await saveContactLead({
    nombre: nombre.trim(),
    empresa: empresa?.trim(),
    correo: correo.trim(),
    telefono: telefono?.trim(),
    mensaje: mensaje.trim(),
    creadoEn: new Date(),
  })

  res.status(201).json({
    ok: true,
    mensaje:
      result.storage === 'mongodb'
        ? 'Solicitud enviada correctamente y guardada en MongoDB.'
        : 'Solicitud enviada correctamente. Actualmente se guarda en memoria local.',
  })
})

router.get('/estado', (_req: Request, res: Response) => {
  res.status(200).json({
    ok: true,
    almacenamiento: process.env.MONGODB_URI ? 'mongodb' : 'memoria',
    registrosLocales: getFallbackLeadCount(),
  })
})

export default router
