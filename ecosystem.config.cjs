module.exports = {
  apps: [
    {
      name: 'innova-api',
      script: './dist-server/server.js',
      cwd: __dirname,
      instances: 1,
      exec_mode: 'fork',
      env: {
        NODE_ENV: 'production',
        PORT: 3001,
      },
    },
  ],
}
