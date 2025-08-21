#!/usr/bin/env node

const { execSync, spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

class ServerManager {
  constructor() {
    this.projectRoot = process.cwd();
    this.configFile = path.join(this.projectRoot, 'vite.config.js');
    this.packageJson = path.join(this.projectRoot, 'package.json');
  }

  // Kill all Node.js processes
  killAllNodeProcesses() {
    try {
      console.log('🔄 Killing all Node.js processes...');
      if (process.platform === 'win32') {
        execSync('taskkill /F /IM node.exe', { stdio: 'ignore' });
      } else {
        execSync('pkill -f node', { stdio: 'ignore' });
      }
      console.log('✅ All Node.js processes terminated');
    } catch (error) {
      console.log('ℹ️ No Node.js processes to kill');
    }
  }

  // Check if port is available
  isPortAvailable(port) {
    try {
      const netstat = execSync(`netstat -ano | findstr :${port}`, { encoding: 'utf8' });
      return !netstat.includes('LISTENING');
    } catch (error) {
      return true; // Port is available if netstat fails
    }
  }

  // Find available port starting from basePort
  findAvailablePort(basePort = 3000) {
    let port = basePort;
    while (!this.isPortAvailable(port) && port < basePort + 100) {
      port++;
    }
    return port;
  }

  // Update Vite config with new port
  updateViteConfig(port) {
    try {
      let config = fs.readFileSync(this.configFile, 'utf8');
      config = config.replace(/port:\s*\d+/, `port: ${port}`);
      fs.writeFileSync(this.configFile, config);
      console.log(`✅ Updated Vite config to use port ${port}`);
    } catch (error) {
      console.error('❌ Failed to update Vite config:', error.message);
    }
  }

  // Start development server
  startDevServer(port = null) {
    try {
      if (!port) {
        port = this.findAvailablePort(3000);
      }

      console.log(`🚀 Starting development server on port ${port}...`);
      this.updateViteConfig(port);

      const child = spawn('npm', ['run', 'dev'], {
        stdio: 'inherit',
        shell: true,
        cwd: this.projectRoot,
      });

      child.on('error', (error) => {
        console.error('❌ Failed to start server:', error.message);
      });

      child.on('close', (code) => {
        console.log(`📴 Server process exited with code ${code}`);
      });

      return child;
    } catch (error) {
      console.error('❌ Failed to start development server:', error.message);
    }
  }

  // Start production server
  startProductionServer(port = 4173) {
    try {
      console.log(`🚀 Starting production server on port ${port}...`);

      // Build first
      console.log('🔨 Building production version...');
      execSync('npm run build', { stdio: 'inherit', cwd: this.projectRoot });

      const child = spawn('npm', ['run', 'preview'], {
        stdio: 'inherit',
        shell: true,
        cwd: this.projectRoot,
      });

      return child;
    } catch (error) {
      console.error('❌ Failed to start production server:', error.message);
    }
  }

  // Check server health
  checkServerHealth(port) {
    try {
      const response = execSync(`curl -s -o /dev/null -w "%{http_code}" http://localhost:${port}`, {
        encoding: 'utf8',
      });
      return response.trim() === '200';
    } catch (error) {
      return false;
    }
  }

  // Display server status
  showServerStatus() {
    console.log('\n📊 Server Status Report');
    console.log('=====================');

    const ports = [3000, 3001, 3002, 3003, 3004, 3005, 3006, 3007, 3008, 4173];

    ports.forEach((port) => {
      const available = this.isPortAvailable(port);
      const healthy = this.checkServerHealth(port);
      const status = available ? '🟢 Available' : healthy ? '🟡 In Use' : '🔴 Blocked';
      console.log(`Port ${port}: ${status}`);
    });
  }

  // Clean up and restart
  restart() {
    console.log('🔄 Restarting server...');
    this.killAllNodeProcesses();
    setTimeout(() => {
      this.startDevServer();
    }, 2000);
  }
}

// CLI Interface
if (require.main === module) {
  const manager = new ServerManager();
  const command = process.argv[2];

  switch (command) {
    case 'start':
      manager.startDevServer();
      break;
    case 'start-prod':
      manager.startProductionServer();
      break;
    case 'kill':
      manager.killAllNodeProcesses();
      break;
    case 'status':
      manager.showServerStatus();
      break;
    case 'restart':
      manager.restart();
      break;
    case 'clean':
      manager.killAllNodeProcesses();
      console.log('🧹 Cleaned up all processes');
      break;
    default:
      console.log(`
🎯 Server Manager - Comprehensive Server Management

Usage:
  node scripts/server-manager.cjs <command>

Commands:
  start       - Start development server
  start-prod  - Start production server
  kill        - Kill all Node.js processes
  status      - Show server status
  restart     - Restart development server
  clean       - Clean up all processes

Examples:
  node scripts/server-manager.cjs start
  node scripts/server-manager.cjs status
  node scripts/server-manager.cjs restart
      `);
  }
}

module.exports = ServerManager;
