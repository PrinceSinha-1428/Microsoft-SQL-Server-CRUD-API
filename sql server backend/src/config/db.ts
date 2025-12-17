import sql from 'mssql';
import { ENV } from './env';


const config : sql.config = {
   user: ENV.DB_USER,
   password: ENV.DB_PASSWORD,
   server: ENV.DB_SERVER,
   port: Number(ENV.DB_PORT),
   database: ENV.DB_NAME,
   options: {
      encrypt: false,
      trustServerCertificate: true
   }
};

export const poolPromise = new sql.ConnectionPool(config)
  .connect()
  .then(pool => {
    console.log("SQL Server Connected");
    return pool;
  });

export { sql };