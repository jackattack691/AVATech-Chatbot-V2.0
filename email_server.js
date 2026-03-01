const http = require('http');
const nodemailer = require('nodemailer');
const fs = require('fs');

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const data = JSON.parse(body);
        const pass = fs.readFileSync('/home/node/.n8n/gmail_pass', 'utf8').trim();
        const transporter = nodemailer.createTransport({
          host: 'smtp.gmail.com',
          port: 465,
          secure: true,
          auth: { user: 'jaakdippenaar@gmail.com', pass: pass }
        });
        const info = await transporter.sendMail({
          from: 'AVA <jaakdippenaar@gmail.com>',
          to: data.to,
          subject: data.subject,
          html: data.html
        });
        res.writeHead(200, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ success: true, messageId: info.messageId }));
      } catch(e) {
        res.writeHead(500, {'Content-Type': 'application/json'});
        res.end(JSON.stringify({ success: false, error: e.message }));
      }
    });
  } else {
    res.writeHead(200);
    res.end('Email server running');
  }
});

server.listen(3001, '127.0.0.1', () => {
  console.log('Email server running on port 3001');
});
