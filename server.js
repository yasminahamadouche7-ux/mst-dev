/**
 * ===================================================================
 * MST DEV - FULL-STACK BACKEND & COMPLETE DATA BACKUP ENGINE
 * Developer: Mustapha (mustaphaotsmanetalba@gmail.com)
 * ===================================================================
 */

const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_DIR = path.join(__dirname, 'data');
const ORDERS_DB_FILE = path.join(DATA_DIR, 'orders.json');
const MESSAGES_DB_FILE = path.join(DATA_DIR, 'messages.json');
const PRIMARY_ADMIN_EMAIL = 'mustaphaotsmanetalba@gmail.com';

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Serve static frontend portfolio files & demos
app.use(express.static(__dirname));

// Database Helpers (Persistent JSON File Storage)
function readJSON(file, defaultVal = []) {
  try {
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(defaultVal, null, 2), 'utf8');
      return defaultVal;
    }
    const raw = fs.readFileSync(file, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error reading ${file}:`, err.message);
    return defaultVal;
  }
}

function writeJSON(file, data) {
  try {
    fs.writeFileSync(file, JSON.stringify(data, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.error(`Error writing ${file}:`, err.message);
    return false;
  }
}

// ===================================================================
// REST API ROUTES
// ===================================================================

// 1. Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    platform: 'Node.js Express Full-Stack',
    developer: 'Mustapha (Mst)',
    email: PRIMARY_ADMIN_EMAIL,
    database_status: 'Connected & Persistent',
    timestamp: new Date().toISOString()
  });
});

// 2. GET /api/orders - Fetch all client website requests
app.get('/api/orders', (req, res) => {
  const orders = readJSON(ORDERS_DB_FILE);
  res.json({
    success: true,
    total: orders.length,
    orders: orders
  });
});

// 3. POST /api/orders - Submit a new website order
app.post('/api/orders', (req, res) => {
  const { clientName, clientEmail, clientPhone, websiteType, budget, paymentMethod, description, imagePreview } = req.body;

  if (!clientName || !clientEmail || !websiteType) {
    return res.status(400).json({ success: false, message: 'Please provide name, email, and website type.' });
  }

  const orders = readJSON(ORDERS_DB_FILE);
  const newOrder = {
    id: Date.now(),
    clientName,
    clientEmail,
    clientPhone: clientPhone || 'N/A',
    websiteType,
    budget: budget || 'Standard',
    paymentMethod: paymentMethod || 'BaridiMob',
    description: description || 'No description provided',
    imagePreview: imagePreview || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=300&q=80',
    status: 'New',
    date: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
  };

  orders.unshift(newOrder);
  writeJSON(ORDERS_DB_FILE, orders);

  console.log(`[NEW ORDER] Received from ${clientName} (${clientEmail}) for ${websiteType}`);

  res.status(201).json({
    success: true,
    message: `Order #${newOrder.id} saved securely to database!`,
    order: newOrder
  });
});

// 4. PATCH /api/orders/:id/status - Update order status (New, In Review, Completed)
app.patch('/api/orders/:id/status', (req, res) => {
  const orderId = parseInt(req.params.id, 10);
  const { status } = req.body;

  if (!['New', 'In Review', 'Completed'].includes(status)) {
    return res.status(400).json({ success: false, message: 'Invalid status' });
  }

  const orders = readJSON(ORDERS_DB_FILE);
  const index = orders.findIndex(o => o.id === orderId);

  if (index === -1) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  orders[index].status = status;
  writeJSON(ORDERS_DB_FILE, orders);

  res.json({
    success: true,
    message: `Order #${orderId} updated to ${status}`,
    order: orders[index]
  });
});

// 5. DELETE /api/orders/:id - Delete an order
app.delete('/api/orders/:id', (req, res) => {
  const orderId = parseInt(req.params.id, 10);
  let orders = readJSON(ORDERS_DB_FILE);
  const initialLength = orders.length;

  orders = orders.filter(o => o.id !== orderId);

  if (orders.length === initialLength) {
    return res.status(404).json({ success: false, message: 'Order not found' });
  }

  writeJSON(ORDERS_DB_FILE, orders);
  res.json({ success: true, message: `Order #${orderId} deleted.` });
});

// 6. POST /api/contact - Save contact form message
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  const messages = readJSON(MESSAGES_DB_FILE);
  const newMsg = {
    id: Date.now(),
    name,
    email,
    subject: subject || 'General Inquiry',
    message,
    date: new Date().toLocaleString('en-US', { timeZone: 'Africa/Algiers' })
  };

  messages.unshift(newMsg);
  writeJSON(MESSAGES_DB_FILE, messages);

  res.status(201).json({ success: true, message: 'Message saved to database successfully!', msg: newMsg });
});

// 7. GET /api/messages - Fetch all contact messages
app.get('/api/messages', (req, res) => {
  const messages = readJSON(MESSAGES_DB_FILE);
  res.json({ success: true, total: messages.length, messages });
});

// ===================================================================
// COMPLETE DATA BACKUP & RESTORE ENGINE (حفظ الداتا كامل واسترجاعها)
// ===================================================================

// GET /api/backup/export - Download full database snapshot as JSON
app.get('/api/backup/export', (req, res) => {
  const orders = readJSON(ORDERS_DB_FILE);
  const messages = readJSON(MESSAGES_DB_FILE);

  const fullBackup = {
    backup_version: "2.0",
    created_at: new Date().toISOString(),
    created_by: "Mustapha (Mst.dev Admin)",
    stats: {
      total_orders: orders.length,
      total_messages: messages.length
    },
    data: {
      orders: orders,
      messages: messages
    }
  };

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename=mst_dev_backup_${Date.now()}.json`);
  res.send(JSON.stringify(fullBackup, null, 2));
});

// GET /api/backup/export-csv - Download orders formatted for Microsoft Excel / Sheets
app.get('/api/backup/export-csv', (req, res) => {
  const orders = readJSON(ORDERS_DB_FILE);
  
  // CSV Headers
  let csv = 'Order ID,Client Name,Email,Phone,Website Type,Budget,Payment Method,Status,Date,Description\n';
  
  orders.forEach(o => {
    const cleanDesc = (o.description || '').replace(/"/g, '""').replace(/\n/g, ' ');
    csv += `"${o.id}","${o.clientName || ''}","${o.clientEmail || ''}","${o.clientPhone || ''}","${o.websiteType || ''}","${o.budget || ''}","${o.paymentMethod || ''}","${o.status || ''}","${o.date || ''}","${cleanDesc}"\n`;
  });

  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename=mst_orders_${Date.now()}.csv`);
  res.send('\uFEFF' + csv); // Include BOM for Excel UTF-8 Arabic support
});

// POST /api/backup/import - Restore entire database from a JSON backup file
app.post('/api/backup/import', (req, res) => {
  try {
    const backup = req.body;
    if (!backup || !backup.data) {
      return res.status(400).json({ success: false, message: 'Invalid backup file structure.' });
    }

    if (Array.isArray(backup.data.orders)) {
      writeJSON(ORDERS_DB_FILE, backup.data.orders);
    }
    if (Array.isArray(backup.data.messages)) {
      writeJSON(MESSAGES_DB_FILE, backup.data.messages);
    }

    res.json({
      success: true,
      message: `Database restored successfully! (${backup.data.orders ? backup.data.orders.length : 0} orders, ${backup.data.messages ? backup.data.messages.length : 0} messages).`
    });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error restoring backup: ' + err.message });
  }
});

// POST /api/bot/whatsapp - Automatic Background WhatsApp Bot Dispatcher (Silent)
app.post('/api/bot/whatsapp', async (req, res) => {
  const { phone, message, order } = req.body;
  const targetPhone = phone || '213779362580';
  console.log(`[WHATSAPP BOT -> +${targetPhone}] Dispatching background bot notification for Order #${order ? order.id : 'N/A'}`);

  try {
    const encodedText = encodeURIComponent(message || 'New order received on portfolio');
    const botUrl = `https://api.callmebot.com/whatsapp.php?phone=${targetPhone}&text=${encodedText}`;
    
    if (typeof fetch !== 'undefined') {
      fetch(botUrl).catch(() => {});
    }
  } catch (err) {
    console.warn('Bot dispatch error:', err.message);
  }

  res.json({
    success: true,
    message: `WhatsApp bot notification dispatched in background to +${targetPhone}`,
    dispatched_to: targetPhone
  });
});

// Start Server
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`=======================================================`);
    console.log(`🚀 MST Dev Portfolio & Backend live at: http://localhost:${PORT}`);
    console.log(`💾 Full Data Backup System & REST API Active`);
    console.log(`📨 Notifications inbox: ${PRIMARY_ADMIN_EMAIL}`);
    console.log(`=======================================================`);
  });
}

module.exports = app;
