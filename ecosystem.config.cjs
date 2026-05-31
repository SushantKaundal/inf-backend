/** PM2 process config — run from /home/ec2-user/inf-backend on EC2 */
module.exports = {
  apps: [
    {
      name: "inf-api",
      cwd: process.env.INF_BACKEND_DIR || "/home/ec2-user/inf-backend",
      script: "src/server.js",
      interpreter: "node",
      instances: 1,
      autorestart: true,
      max_memory_restart: "400M",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
