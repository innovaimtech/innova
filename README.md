# Innova IM Tech SpA

Landing corporativa desarrollada con `React`, `TypeScript`, `Vite`, `Node.js` y soporte opcional para `MongoDB`.

## Stack

- Frontend: `React 18` + `Vite`
- Backend: `Express`
- Base de datos: `MongoDB` opcional para guardar formularios
- Deploy recomendado: `Vercel`

## Scripts

```bash
npm install
npm run dev
npm run check
npm run lint
npm run build
npm run build:prod
npm run build:vps
npm run start:server
```

## Variables de entorno

Crear un archivo `.env` usando `.env.example` como base:

```env
PORT=3001
MONGODB_URI=
MONGODB_DB=innova_im_tech
```

## Desarrollo local

```bash
npm install
npm run dev
```

Esto levanta:

- Frontend en `http://localhost:5173`
- Backend en `http://localhost:3001`

## Producción

Antes de desplegar:

```bash
npm run build:prod
```

Este comando valida:

- tipos con `TypeScript`
- reglas con `ESLint`
- build final con `Vite`

## Deploy recomendado en Vercel

### 1. Subir el proyecto

- conectar el repositorio en `Vercel`
- framework detectado: `Vite`

### 2. Configurar variables

Agregar en Vercel:

- `MONGODB_URI`
- `MONGODB_DB`

Si `MONGODB_URI` no está configurado, el formulario funciona igualmente, pero guarda temporalmente en memoria.

### 3. Build y publicación

Configuración recomendada:

- Build Command: `npm run build`
- Output Directory: `dist`

La API queda servida por `Vercel Functions` usando `api/index.ts`.

### 4. Dominio personalizado

Si el sitio tendrá dominio propio:

- entrar al proyecto en `Vercel`
- abrir `Settings > Domains`
- agregar el dominio principal, por ejemplo `tudominio.com`
- agregar también la versión `www.tudominio.com` si la van a usar
- definir cuál será el dominio principal del sitio

Si el dominio está administrado fuera de Vercel:

- crear en tu proveedor DNS los registros que Vercel indique para verificar el dominio
- esperar la propagación DNS
- comprobar que el dominio quede con certificado `HTTPS` activo

### 5. Checklist final antes de publicar

- ejecutar `npm run build:prod`
- configurar `MONGODB_URI` y `MONGODB_DB` si quieren persistencia real
- verificar que el formulario responda en producción
- revisar que el dominio principal abra correctamente con `https`
- validar que `www` redireccione al dominio principal o viceversa

## Despliegue en otro servidor

Si en vez de `Vercel` van a usar un servidor propio o VPS:

- construir frontend y backend con `npm run build:vps`
- levantar la API con `pm2` usando `ecosystem.config.cjs`
- servir `dist` con `Nginx`
- configurar proxy para `/api` hacia `http://127.0.0.1:3001`
- instalar certificado `SSL`
- apuntar el dominio y subdominio hacia la IP pública del VPS

### Archivos preparados para VPS

- `tsconfig.server.json`: compila la API de `api/` hacia `dist-server/`
- `ecosystem.config.cjs`: arranque recomendado con `PM2`
- `deploy/nginx-innova.conf.example`: ejemplo base de configuración `Nginx`

### Flujo recomendado para VPS

```bash
npm install
npm run build:vps
npm run start:server
```

Si usarán `PM2`:

```bash
pm2 start ecosystem.config.cjs
pm2 save
pm2 startup
```

### Dominio en VPS

Cuando ya tengan el servidor:

- apuntar el registro `A` del dominio principal a la IP pública del VPS
- apuntar `www` con otro `A` o con `CNAME`, según el proveedor DNS que usen
- copiar y adaptar `deploy/nginx-innova.conf.example`
- activar el sitio en `Nginx`
- emitir certificado `SSL` con `Certbot`
- validar que `https://tudominio.com` y `https://www.tudominio.com` respondan correctamente

## Estructura principal

```text
src/
  components/
  pages/
api/
  routes/
  lib/
public/
  brand/
```

## Contacto implementado

El formulario del sitio envía datos a:

```text
POST /api/contacto
```

Y soporta:

- almacenamiento en memoria cuando no hay MongoDB
- almacenamiento persistente cuando existe `MONGODB_URI`

## Estado del proyecto

- tema claro y oscuro
- diseño responsive optimizado para móvil
- menú hamburguesa y accesos flotantes
- sección de servicios con modal
- misión y visión
- footer corporativo
- validado con `npm run check`, `npm run lint` y `npm run build:prod`
- listo para producción y deploy
