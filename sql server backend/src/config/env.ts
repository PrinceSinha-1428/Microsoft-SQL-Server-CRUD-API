import 'dotenv/config';


export const ENV = {
   port: process.env.PORT!,
   JWTSECRET: process.env.JWTSECRET!,
   DB_USER: process.env.DB_USER!,
   DB_PASSWORD: process.env.DB_PASSWORD!,
   DB_SERVER: process.env.DB_SERVER!,
   DB_PORT: process.env.DB_PORT!,
   DB_NAME: process.env.DB_NAME!,
   NODE_ENV: process.env.NODE_ENV!

}