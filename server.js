const express = require('express');
const path = require('path');
const app = express();

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));

// Train database (equivalent to TrainService.java)
const TRAINS = {
  '12002': { trainNumber: '12002', trainName: 'Shatabdi Express',       currentStation: 'New Delhi',         nextStation: 'Kanpur Central',   status: 'Running Late', delay: '15 min' },
  '12301': { trainNumber: '12301', trainName: 'Howrah Rajdhani',        currentStation: 'Mughal Sarai',      nextStation: 'Patna Junction',   status: 'On Time',      delay: '0 min'  },
  '12951': { trainNumber: '12951', trainName: 'Mumbai Rajdhani',        currentStation: 'Vadodara Junction', nextStation: 'Surat',            status: 'On Time',      delay: '0 min'  },
  '12259': { trainNumber: '12259', trainName: 'Duronto Express',        currentStation: 'Nagpur',            nextStation: 'Bhopal Junction',  status: 'Running Late', delay: '30 min' },
  '22691': { trainNumber: '22691', trainName: 'Rajdhani Express',       currentStation: 'Bangalore City',    nextStation: 'Jolarpettai',      status: 'On Time',      delay: '0 min'  },
  '12627': { trainNumber: '12627', trainName: 'Karnataka Express',      currentStation: 'Pune Junction',     nextStation: 'Daund Junction',   status: 'Running Late', delay: '10 min' },
  '11001': { trainNumber: '11001', trainName: 'Deccan Express',         currentStation: 'Lonavala',          nextStation: 'Pune Junction',    status: 'On Time',      delay: '0 min'  },
  '12004': { trainNumber: '12004', trainName: 'New Delhi Shatabdi',     currentStation: 'Amritsar Junction', nextStation: 'Jalandhar City',   status: 'On Time',      delay: '0 min'  },
};

// Equivalent to TrainServlet.java doGet()
app.get('/status', (req, res) => {
  const trainNumber = (req.query.trainNumber || '').trim();
  const train = TRAINS[trainNumber] || null;
  res.send(renderResult(train, trainNumber));
});

function renderResult(train, trainNumber) {
  const content = train ? `
    <div class="row"><span class="label">Train Number</span><span class="value">${train.trainNumber}</span></div>
    <div class="row"><span class="label">Train Name</span><span class="value">${train.trainName}</span></div>
    <div class="row"><span class="label">Current Station</span><span class="value">📍 ${train.currentStation}</span></div>
    <div class="row"><span class="label">Next Station</span><span class="value">➡️ ${train.nextStation}</span></div>
    <div class="row">
      <span class="label">Status</span>
      <span class="value ${train.status === 'On Time' ? 'on-time' : 'late'}">
        ${train.status === 'On Time' ? '✅' : '⚠️'} ${train.status}
      </span>
    </div>
    <div class="row"><span class="label">Delay</span><span class="value">${train.delay}</span></div>
  ` : `
    <div class="not-found">
      ❌ Train not found
      <span>No data found for train number: <b>${trainNumber}</b></span>
    </div>
  `;

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>🚆 Train Status Result</title>
<style>
* { margin:0; padding:0; box-sizing:border-box; }
body { font-family:'Segoe UI',sans-serif; background:linear-gradient(135deg,#1a1a2e,#16213e,#0f3460); min-height:100vh; display:flex; justify-content:center; align-items:center; }
.card { background:rgba(255,255,255,0.08); border:1px solid rgba(255,255,255,0.15); border-radius:20px; padding:40px; width:100%; max-width:480px; backdrop-filter:blur(10px); }
h1 { color:#fff; font-size:1.8em; margin-bottom:24px; text-align:center; }
.row { display:flex; justify-content:space-between; padding:12px 0; border-bottom:1px solid rgba(255,255,255,0.08); }
.row:last-of-type { border-bottom:none; }
.label { color:#aaa; font-size:0.9em; }
.value { color:#fff; font-weight:bold; font-size:0.95em; text-align:right; }
.on-time { color:#2ed573; }
.late { color:#ff4757; }
.not-found { text-align:center; color:#ff6b6b; font-size:1.1em; padding:20px 0; }
.not-found span { display:block; color:#aaa; font-size:0.85em; margin-top:8px; }
.back-btn { display:block; margin-top:24px; text-align:center; padding:12px; border-radius:12px; background:rgba(255,255,255,0.1); color:#fff; text-decoration:none; border:1px solid rgba(255,255,255,0.2); }
.back-btn:hover { background:rgba(255,255,255,0.2); }
</style>
</head>
<body>
<div class="card">
  <h1>🚆 Train Status</h1>
  ${content}
  <a href="/" class="back-btn">← Search Again</a>
</div>
</body>
</html>`;
}

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Train Status App running at http://localhost:${PORT}`));
