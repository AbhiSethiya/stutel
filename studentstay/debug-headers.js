import https from 'https';

const options = {
  hostname: 'stutel.vercel.app',
  path: '/sitemap.xml',
  method: 'GET',
  headers: {
    'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'
  }
};

const req = https.request(options, (res) => {
  console.log('Status Code:', res.statusCode);
  console.log('Headers:', JSON.stringify(res.headers, null, 2));
  
  let body = '';
  res.on('data', (chunk) => body += chunk);
  res.on('end', () => {
    console.log('Body Preview:', body.substring(0, 100));
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.end();
