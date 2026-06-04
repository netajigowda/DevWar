import app from './app.js';
import config from './config/index.js';
import { connectDatabase } from './libs/database.js';

const start = async () => {
  await connectDatabase();

  app.listen(config.PORT, () => {
    console.log(`DevBattle API running in ${config.NODE_ENV} mode on port ${config.PORT}`);
  });
};

start().catch((error) => {
  console.error('Failed to start server', error);
  process.exit(1);
});
