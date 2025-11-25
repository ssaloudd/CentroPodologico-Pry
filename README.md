<h1 align="center"> # CentroPodologico-Pry :hospital: </h1>

Sistema de gestión de pacientes y podólogas para un centro podológico. Usando NodeJS/Express (API), Next.js (Frontend) y Prisma con MySQL.

:construction: Proyecto en construcción :construction:


## :clipboard: Requisitos previos
- Node.js v18.x o superior (incluye npm)
- Git
- Un servidor de base de datos MySQL 8.x (puede ser XAMPP, WAMP, Docker, etc.)

:rotating_light: OJO: Se debe tener una base de datos MySQL creada. El script creará las tablas, pero no la base de datos en sí. (Ej: centropodologico).


## Clonar el repositorio
```
git clone https://github.com/ssaloudd/CentroPodologico-Pry.git
cd CentroPodologico-Pry
```

## :rocket: Backend (Node.js + Express + Prisma)
En una terminal, navega a la carpeta del servidor.

###     1. Instalar dependencias
```
cd server
npm install cors prisma --save-dev
```

###     2. Configurar la Base de Datos (.env)
Dentro de la carpeta server/, crea un archivo llamado .env y añade tu cadena de conexión a MySQL. Debe lucir así (CAMBIAR DE ACUERDO A TUS CREDENCIALES):
```
# URL de conexión a tu base de datos MySQL
# Reemplaza USER, PASSWORD, HOST, PORT y DATABASE_NAME
# DATABASE_URL="mysql://USER:PASSWORD@HOST:PORT/DATABASE_NAME"

DATABASE_URL="mysql://root:12345@localhost:3306/centropodologico"
```

###     3. Aplicar migraciones
Este comando leerá el `schema.prisma` y creará todas las tablas en tu base de datos MySQL.
```
npx dotenv npx prisma migrate dev
```

###     4. Ejecutar servidor
Con las dependencias instaladas y las migraciones aplicadas, ejecuta el servidor de desarrollo:
```
npm run dev
```
:heavy_check_mark: El servidor de la API estará corriendo en http://localhost:5000



## :sunrise: Frontend (Next.js)
Al mismo tiempo, en una nueva terminal, navega a la carpeta del cliente.

###     1. Instalar dependencias
```
cd client
npm install
```

###     2. Ejecutar servidor
```
npm run dev
```
:heavy_check_mark: El servidor del frontend estará corriendo en http://localhost:3000


## :star2: Ejecución
Para usar la aplicación, asegúrate de que ambos servidores (backend y frontend) estén ejecutándose.

- Dashboard Principal: http://localhost:3000

- Gestión de Podólogas: http://localhost:3000/podologas

- Gestión de Pacientes: http://localhost:3000/pacientes

- API Base URL (para Postman): http://localhost:5000/api/



## INTEGRANTES DEL PROYECTO
- Salomé Alcocer
- Andrea Cofre
- Jason Ruiz