
module.exports = {
  apps : [{
    name: 'nodejs-approfondissement',
    script: './server.js',
    instances: 3,             
    autorestart: true,
    max_memory_restart: '200M',
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    merge_logs: true,
    env: {
      NODE_ENV: 'production'
    }
  }]
};
