#!/usr/bin/env node

const { program } = require('commander');
const fs = require('fs-extra');
const path = require('path');
const chokidar = require('chokidar');
const { spawn } = require('child_process');
const chalk = require('chalk');
const transpileBackend = require('../lib/backend/compiler');
const transpileFrontend = require('../lib/frontend/compiler');

let nodeProcess = null;

const buildProject = () => {
  console.log(chalk.yellow('Membangun proyek...'));
  const srcDir = path.join(process.cwd(), 'src');
  const distDir = path.join(process.cwd(), '.wanz-dist');
  
  fs.ensureDirSync(distDir);
  fs.emptyDirSync(distDir);

  const backendSrc = path.join(srcDir, 'backend');
  const frontendSrc = path.join(srcDir, 'frontend');
  const backendDist = path.join(distDir, 'backend');
  const frontendDist = path.join(distDir, 'frontend');
  
  fs.ensureDirSync(backendDist);
  fs.ensureDirSync(frontendDist);

  fs.readdirSync(backendSrc).forEach(file => {
    if (path.extname(file) === '.id') {
      const filePath = path.join(backendSrc, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const compiledContent = transpileBackend(content);
      const newFileName = file.replace('.id', '.js');
      fs.writeFileSync(path.join(backendDist, newFileName), compiledContent);
    }
  });

  fs.readdirSync(frontendSrc).forEach(file => {
    if (path.extname(file) === '.wz') {
      const filePath = path.join(frontendSrc, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const compiledContent = transpileFrontend(content);
      const newFileName = file.replace('.wz', '.js');
      fs.writeFileSync(path.join(frontendDist, newFileName), compiledContent);
    }
  });
  console.log(chalk.green('Build selesai.'));
};

const startServer = () => {
  if (nodeProcess) {
    nodeProcess.kill();
  }
  const entryFile = path.join(process.cwd(), '.wanz-dist', 'backend', 'server.js');
  nodeProcess = spawn('node', [entryFile], { stdio: 'inherit' });

  nodeProcess.on('close', (code) => {
    if (code !== null && code !== 0) {
      console.log(chalk.red(`Server berhenti dengan kode error: ${code}`));
    }
  });
};

program
  .command('create <projectName>')
  .description('Membuat proyek wanz baru')
  .action((projectName) => {
    const projectPath = path.join(process.cwd(), projectName);
    const templatePath = path.join(__dirname, '..', 'template');
    
    if (fs.existsSync(projectPath)) {
      console.error(chalk.red(`Error: Direktori ${projectName} sudah ada.`));
      return;
    }
    
    console.log(chalk.blue(`Membuat proyek di ${projectPath}...`));
    fs.copySync(templatePath, projectPath);
    console.log(chalk.green('Proyek berhasil dibuat!'));
    console.log(`\nMasuk ke direktori proyek:\n ${chalk.cyan(`cd ${projectName}`)}`);
    console.log(`\nJalankan development server:\n ${chalk.cyan('wanz run')}`);
  });

program
  .command('run')
  .description('Menjalankan development server')
  .action(() => {
    buildProject();
    startServer();

    const watcher = chokidar.watch(path.join(process.cwd(), 'src'), {
      ignored: /(^|[\/\\])\../,
      persistent: true
    });

    watcher.on('change', (filePath) => {
      console.log(chalk.cyan(`\nFile berubah: ${path.basename(filePath)}`));
      buildProject();
      console.log(chalk.yellow('Me-restart server...'));
      startServer();
    });
  });

program.parse(process.argv);