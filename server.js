const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 8081;
const DATA_FILE = path.join(__dirname, 'user_sync_data.json');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

function getLocalIpAddresses() {
  const interfaces = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(interfaces)) {
    for (const iface of interfaces[name]) {
      if (iface.family === 'IPv4' && !iface.internal) {
        if (!iface.address.startsWith('169.254.')) {
          addresses.push({ name, ip: iface.address });
        }
      }
    }
  }
  return addresses;
}

function normalizeMatrixAndSrs(data) {
  if (!data || typeof data !== 'object') return data;
  data.srsSectionMap = data.srsSectionMap || {};
  data.srsChapterAggMap = data.srsChapterAggMap || {};
  data.masteryMap = data.masteryMap || {};
  data.matrixMap = data.matrixMap || {};
  data.deckSessions = data.deckSessions || {};

  const normMatrix = {};
  for (const [id, val] of Object.entries(data.matrixMap)) {
    if (typeof val === 'object' && val !== null && val.color) {
      normMatrix[id] = val;
    } else if (typeof val === 'string') {
      const r = data.srsSectionMap[id];
      normMatrix[id] = { color: val, updatedAt: r ? (r.updatedAt || 1) : 1 };
    }
  }
  for (const [id, r] of Object.entries(data.srsSectionMap)) {
    if (!r || r.state === 'new') continue;
    const c = (r.lastRating === 'easy' || r.interval >= 4 || r.state === 'mastered')
      ? 'green'
      : (r.lastRating === 'medium' ? 'orange' : 'red');
    const existing = normMatrix[id];
    const rTime = r.updatedAt || 1;
    if (!existing || (existing.updatedAt || 0) <= rTime) {
      normMatrix[id] = { color: c, updatedAt: rTime };
    }
  }
  data.matrixMap = normMatrix;
  return data;
}

// Load server-side persisted sync data
function loadServerData() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, 'utf8');
      return normalizeMatrixAndSrs(JSON.parse(raw));
    }
  } catch (e) {
    console.error('Error reading sync data:', e);
  }
  return {
    masteryMap: {},
    srsSectionMap: {},
    srsChapterAggMap: {},
    matrixMap: {},
    deckSessions: {},
    lastUpdated: new Date().toISOString()
  };
}

// Save server-side data
function saveServerData(data) {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (e) {
    console.error('Error writing sync data:', e);
    return false;
  }
}

// Conflict-free merge algorithm
function mergeSrsMaps(baseMap = {}, incomingMap = {}) {
  const merged = { ...baseMap };
  for (const [cardId, inRecord] of Object.entries(incomingMap || {})) {
    const baseRecord = merged[cardId];
    if (!baseRecord) {
      merged[cardId] = inRecord;
    } else {
      const timeBase = baseRecord.updatedAt || (baseRecord.lastReviewed ? new Date(baseRecord.lastReviewed).getTime() : 0);
      const timeIn = inRecord.updatedAt || (inRecord.lastReviewed ? new Date(inRecord.lastReviewed).getTime() : 0);
      if (timeIn > timeBase) {
        merged[cardId] = inRecord;
      } else if (timeIn === timeBase) {
        // tie-breaker: keep record with higher reps/interval
        merged[cardId] = (inRecord.reps || 0) >= (baseRecord.reps || 0) ? inRecord : baseRecord;
      }
    }
  }
  return merged;
}

function mergeMatrixMaps(baseMap = {}, incomingMap = {}) {
  const merged = { ...baseMap };
  for (const [id, inVal] of Object.entries(incomingMap || {})) {
    const baseVal = merged[id];
    if (!baseVal) {
      merged[id] = inVal;
    } else {
      const timeBase = (typeof baseVal === 'object' && baseVal !== null && baseVal.updatedAt) ? baseVal.updatedAt : 0;
      const timeIn = (typeof inVal === 'object' && inVal !== null && inVal.updatedAt) ? inVal.updatedAt : 0;
      if (timeIn >= timeBase) {
        merged[id] = inVal;
      }
    }
  }
  return merged;
}

function mergeDeckSessions(baseMap = {}, incomingMap = {}) {
  const merged = { ...baseMap };
  for (const [key, inSess] of Object.entries(incomingMap || {})) {
    if (!inSess || typeof inSess !== 'object') continue;
    const baseSess = merged[key];
    if (!baseSess) {
      merged[key] = inSess;
    } else {
      const timeBase = baseSess.updatedAt || 0;
      const timeIn = inSess.updatedAt || 0;
      if (timeIn > timeBase) {
        merged[key] = inSess;
      } else if (timeIn === timeBase) {
        const compIn = Array.isArray(inSess.completed) ? inSess.completed.length : 0;
        const compBase = Array.isArray(baseSess.completed) ? baseSess.completed.length : 0;
        if (compIn >= compBase) merged[key] = inSess;
      }
    }
  }
  return merged;
}

function mergeMasteryMaps(baseMap = {}, incomingMap = {}) {
  const merged = { ...baseMap };
  for (const [id, inVal] of Object.entries(incomingMap || {})) {
    const baseVal = merged[id];
    if (!baseVal) {
      merged[id] = inVal;
    } else {
      const timeBase = (typeof baseVal === 'object' && baseVal.updatedAt) ? baseVal.updatedAt : 0;
      const timeIn = (typeof inVal === 'object' && inVal.updatedAt) ? inVal.updatedAt : 0;
      if (timeIn >= timeBase) {
        merged[id] = inVal;
      }
    }
  }
  return merged;
}

const server = http.createServer((req, res) => {
  // CORS headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const parsedUrl = req.url.split('?')[0];

  // API 1: GET /api/sync (Fetch server memory state)
  if (req.method === 'GET' && parsedUrl === '/api/sync') {
    const data = loadServerData();
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({
      success: true,
      data,
      serverTime: new Date().toISOString()
    }));
    return;
  }

  // API 2: POST /api/sync (Push local memory state & receive merged state)
  if (req.method === 'POST' && parsedUrl === '/api/sync') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        const incoming = JSON.parse(body || '{}');
        const current = loadServerData();

        const merged = normalizeMatrixAndSrs({
          masteryMap: mergeMasteryMaps(current.masteryMap, incoming.masteryMap),
          matrixMap: mergeMatrixMaps(current.matrixMap, incoming.matrixMap),
          srsSectionMap: mergeSrsMaps(current.srsSectionMap, incoming.srsSectionMap),
          srsChapterAggMap: mergeSrsMaps(current.srsChapterAggMap, incoming.srsChapterAggMap),
          deckSessions: mergeDeckSessions(current.deckSessions, incoming.deckSessions),
          lastUpdated: new Date().toISOString()
        });

        saveServerData(merged);

        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
          success: true,
          data: merged,
          serverTime: merged.lastUpdated
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ success: false, error: err.message }));
      }
    });
    return;
  }

  // API 3: GET /api/backup (Download full JSON backup file)
  if (req.method === 'GET' && parsedUrl === '/api/backup') {
    const data = loadServerData();
    const filename = `geotech_memory_backup_${new Date().toISOString().slice(0, 10)}.json`;
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Content-Disposition': `attachment; filename="${filename}"`
    });
    res.end(JSON.stringify(data, null, 2));
    return;
  }

  // API 4: POST /api/reset (Wipe server memory data)
  if (req.method === 'POST' && parsedUrl === '/api/reset') {
    const emptyData = {
      masteryMap: {},
      srsSectionMap: {},
      srsChapterAggMap: {},
      lastUpdated: new Date().toISOString()
    };
    saveServerData(emptyData);
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ success: true, message: 'Server data reset' }));
    return;
  }

  // Static File Serving
  let reqUrl = parsedUrl;
  if (reqUrl === '/' || reqUrl === '') {
    reqUrl = '/index.html';
  }

  const filePath = path.join(__dirname, reqUrl);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, data) => {
    if (err) {
      if (err.code === 'ENOENT') {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 Not Found: ' + reqUrl);
      } else {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('500 Server Error: ' + err.code);
      }
      return;
    }

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    });
    res.end(data);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  const ips = getLocalIpAddresses();
  console.log('\n===============================================================');
  console.log('  🚀 注册土木工程师（岩土）专业考试 · 小平板极速复习系统已启动！');
  console.log('  🔄 局域网多设备无缝实时同步服务已就绪！');
  console.log('===============================================================');
  console.log('  💻 本机浏览器访问：');
  console.log(`     http://localhost:${PORT}`);
  console.log('');
  if (ips.length > 0) {
    console.log('  📱 小平板 / 手机（连接相同 Wi-Fi 路由器）在浏览器中打开：');
    ips.forEach(item => {
      console.log(`     👉 http://${item.ip}:${PORT}  (${item.name})`);
    });
  } else {
    console.log(`  📱 小平板可通过本机局域网 IP 访问：http://<本机局域网IP>:${PORT}`);
  }
  console.log('---------------------------------------------------------------');
  console.log('  💡 平板小技巧：');
  console.log('     1. 在 iPad / Android 平板浏览器中点击“分享 / 设置”');
  console.log('     2. 选择“添加到主屏幕 (Add to Home Screen)”');
  console.log('     3. 即可像专属原生 App 一样全屏免打扰复习！');
  console.log('===============================================================\n');
});
