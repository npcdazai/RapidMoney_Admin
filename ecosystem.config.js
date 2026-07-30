module.exports = {
  apps: [
    {
      name: 'rapidmoney-admin',
      cwd: '/home/ubuntu/RapidMoney_Projects/RapidMoney_Admin',
      script: 'serve',
      instances: 1,
      exec_mode: 'fork',

      env: {
        NODE_ENV: 'production',
        PM2_SERVE_PATH: './build',
        PM2_SERVE_PORT: 3002,
        PM2_SERVE_SPA: 'true',
        PM2_SERVE_HOMEPAGE: '/index.html',
      },

      // Restart policy
      autorestart: true,
      watch: false,
      max_memory_restart: '300M',
      min_uptime: '10s',
      max_restarts: 10,
      restart_delay: 4000,

      // Logs
      error_file: './logs/pm2-error.log',
      out_file: './logs/pm2-out.log',
      merge_logs: true,
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',

      kill_timeout: 5000,
    },
  ],
};
