## 1. Diseño de Arquitectura
```mermaid
flowchart LR
    A["Navegador del cliente"] --> B["Frontend React + Vite"]
    B --> C["API Node.js + Express"]
    C --> D["MongoDB"]
    B --> E["WhatsApp directo"]
```

## 2. Descripción Tecnológica
- Frontend: `React 18` + `Vite` + `CSS` moderno con variables de tema.
- Backend: `Node.js` + `Express` para manejar el formulario de contacto y futura extensión comercial.
- Base de datos: `MongoDB` para almacenar solicitudes de contacto si se habilita persistencia en esta fase.
- Gestión de estado: hooks nativos de React.
- Estilo visual: CSS modular global con sistema de tokens para tema claro y oscuro.
- Despliegue sugerido: frontend estático y backend Node desacoplado o monolito liviano según necesidad comercial.

## 3. Definición de Rutas
| Ruta | Propósito |
|------|-----------|
| / | Landing principal de `Innova IM Tech SpA` |
| /api/contacto | Recibir solicitudes enviadas desde el formulario |

## 4. Definición de API
### 4.1 Tipos base
```ts
type ContactoPayload = {
  nombre: string;
  empresa?: string;
  correo: string;
  telefono?: string;
  mensaje: string;
};

type ContactoRespuesta = {
  ok: boolean;
  mensaje: string;
};
```

### 4.2 Endpoint principal
| Método | Ruta | Descripción |
|--------|------|-------------|
| POST | /api/contacto | Valida y registra una solicitud de contacto de un cliente potencial |

### 4.3 Esquema de solicitud
```json
{
  "nombre": "Cliente Ejemplo",
  "empresa": "Empresa Demo",
  "correo": "cliente@correo.com",
  "telefono": "+56 900000000",
  "mensaje": "Necesito una cotización para desarrollo web."
}
```

### 4.4 Esquema de respuesta
```json
{
  "ok": true,
  "mensaje": "Solicitud enviada correctamente."
}
```

## 5. Diagrama de Servidor
```mermaid
flowchart TD
    A["Ruta Express"] --> B["Controlador de contacto"]
    B --> C["Servicio de validación y envío"]
    C --> D["Repositorio MongoDB"]
```

## 6. Modelo de Datos
### 6.1 Definición del Modelo
```mermaid
erDiagram
    CONTACTO {
        string nombre
        string empresa
        string correo
        string telefono
        string mensaje
        date creadoEn
    }
```

### 6.2 Definición Inicial
```js
const ContactoSchema = {
  nombre: { type: "String", required: true },
  empresa: { type: "String", required: false },
  correo: { type: "String", required: true },
  telefono: { type: "String", required: false },
  mensaje: { type: "String", required: true },
  creadoEn: { type: "Date", default: "Date.now" }
};
```

## 7. Decisiones Técnicas Clave
- La aplicación se diseña como una landing corporativa de una sola página para maximizar claridad y conversión.
- El frontend funciona aun sin base de datos; si se requiere una salida rápida, el formulario puede iniciar en modo visual o con envío a correo/WhatsApp.
- `MongoDB` queda preparada como opción natural para almacenar leads sin complicar la arquitectura.
- El sistema de tema claro/oscuro usa variables CSS para conservar coherencia cromática con la marca.
- Las imágenes entregadas por el cliente se reutilizan como fuente del logo y guía visual de marca.
