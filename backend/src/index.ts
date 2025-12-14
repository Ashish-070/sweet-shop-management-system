import app from './app';
import server from './server';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Start the server
server(app, PORT as number, NODE_ENV as string)
  .then(() => {
    console.log(`
╔═══════════════════════════════════════════════════════╗
║      🍬 Sweet Shop Management System 🍬              ║
║                   PHASE 1 - BACKEND                   ║
╚═══════════════════════════════════════════════════════╝

🚀 Server Configuration
   ├─ Port: ${PORT}
   ├─ Environment: ${NODE_ENV}
   ├─ API Base URL: http://localhost:${PORT}
   └─ CORS Origin: ${process.env.CORS_ORIGIN}

✨ Ready to serve sweet data!
    `);
  })
  .catch((error) => {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  });
