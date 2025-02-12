export default () => ({
  port: parseInt(process.env.PORT, 10) || 3000,
  database: {
    dialect: process.env.DB_CONNECTION || 'postgres',
    host: process.env.DB_HOST || '120.0.0.1',
    port: parseInt(process.env.DB_PORT, 10) || 5432,
    username: process.env.DB_USERNAME || 'postgres',
    password: process.env.DB_PASSWORD || 'postgres',
    database: process.env.DB_DATABASE || 'postgres'
  },
  jwt: {
    expiresIn: process.env.JWT_EXPIRESIN,
    secretOrKey: process.env.JWT_SECRETORKEY,
    refreshTokenExpiresIn: process.env.JWT_REFREST_TOKEN_EXPIRESIN,
  },
});
