const starterData = {
  Customers: [],
  "Flower Stock Records": [
    {
      id: "F001",
      name: "Red Roses",
      category: "Roses",
      price: 5,
      quantity: 50,
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600"
    },
    {
      id: "F002",
      name: "Pink Tulips",
      category: "Tulips",
      price: 4,
      quantity: 35,
      image: "https://images.unsplash.com/photo-1520763185298-1b434c919102?w=600"
    },
    {
      id: "F003",
      name: "Flower Bouquet",
      category: "Bouquets",
      price: 25,
      quantity: 20,
      image: "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?w=600"
    }
  ],
  "Flower Billing": [],
  Payments: [],
  Accounting: [],
  "Balance Sheet": [],
  Finance: [],
  "Cash Management": [],
  "Supply Chain": [],
  "Monitoring & Control": [],
  "Market Research": [],
  "Customer Service": [],
  "Human Resources": []
};

function loadData() {
  try {
    const saved = localStorage.getItem("udugFlowersSystem");
    return saved ? { ...starterData, ...JSON.parse(saved) }
                 : JSON.parse(JSON.stringify(starterData));
  } catch {
    return JSON.parse(JSON.stringify(starterData));
  }
}

let db = loadData();
let currentPage = "Dashboard";

function saveData() {
  localStorage.setItem("udugFlowersSystem", JSON.stringify(db));
  renderPage(currentPage);
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}

function money(value) {
  return "$" + Number(value || 0).toFixed(2);
}

function makeId(prefix = "ID") {
  return prefix + Date.now().toString().slice(-8);
}

function totalRevenue() {
  return db.Payments
    .filter(p => p.status === "Paid")
    .reduce((sum, p) => sum + Number(p.amount), 0);
}

function totalOrders() {
  return db["Flower Billing"].length;
}

function findCustomer(id) {
  return db.Customers.find(c => c.id === id);
}

function findFlower(id) {
  return db["Flower Stock Records"].find(f => f.id === id);
}

// NAVIGATION
document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll("#navigation a")
      .forEach(a => a.classList.remove("active"));

    link.classList.add("active");
    currentPage = link.dataset.page;

    document.getElementById("pageTitle").textContent = currentPage;
    renderPage(currentPage);
  });
});

// DASHBOARD
function dashboardHTML() {
  const flowers = db["Flower Stock Records"];
  const customers = db.Customers;
  const orders = db["Flower Billing"];

  return `
    <div class="hero">
      <h2>Welcome to Udug Flowers 🌸</h2>
      <p>Fresh Flowers, Beautiful Moments and Happy Customers.</p>
    </div>

    <div class="stats">
      <div class="stat">
        <span>Total Flower Types</span>
        <strong>${flowers.length}</strong>
      </div>
      <div class="stat">
        <span>Total Customers</span>
        <strong>${customers.length}</strong>
      </div>
      <div class="stat">
        <span>Total Orders</span>
        <strong>${orders.length}</strong>
      </div>
      <div class="stat">
        <span>Total Revenue</span>
        <strong>${money(totalRevenue())}</strong>
      </div>
    </div>

    <div class="panel">
      <h3>Beautiful Flowers Collection 🌷</h3>
      <div class="flower-grid">
        ${flowers.slice(0, 6).map(f => `
          <div class="flower-card">
            <img src="${escapeHTML(f.image || "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600")}" alt="${escapeHTML(f.name)}">
            <div>
              <h3>${escapeHTML(f.name)}</h3>
              <p>${escapeHTML(f.category)}</p>
              <strong>${money(f.price)}</strong>
            </div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
}

// MODULE FIELD DEFINITIONS
const fields = {
  Customers: [
    ["name", "Customer Name", "text"],
    ["phone", "Phone Number", "text"],
    ["email", "Email Address", "email"],
    ["address", "Address", "text"]
  ],

  "Flower Stock Records": [
    ["name", "Flower Name", "text"],
    ["category", "Category", "text"],
    ["price", "Price ($)", "number"],
    ["quantity", "Stock Quantity", "number"],
    ["image", "Flower Image URL", "url"]
  ],

  "Flower Billing": [
    ["customer", "Customer ID", "text"],
    ["flower", "Flower ID", "text"],
    ["quantity", "Quantity", "number"],
    ["amount", "Total Amount ($)", "number"],
    ["date", "Billing Date", "date"]
  ],

  Payments: [
    ["orderId", "Order ID", "text"],
    ["amount", "Amount ($)", "number"],
    ["method", "Payment Method", "text"],
    ["status", "Payment Status", "text"]
  ],

  Accounting: [
    ["description", "Description", "text"],
    ["income", "Income ($)", "number"],
    ["expense", "Expense ($)", "number"],
    ["date", "Date", "date"]
  ],

  "Balance Sheet": [
    ["assets", "Total Assets ($)", "number"],
    ["liabilities", "Total Liabilities ($)", "number"],
    ["capital", "Owner Capital ($)", "number"],
    ["date", "Date", "date"]
  ],

  Finance: [
    ["description", "Financial Description", "text"],
    ["amount", "Amount ($)", "number"],
    ["type", "Income or Expense", "text"],
    ["date", "Date", "date"]
  ],

  "Cash Management": [
    ["description", "Cash Description", "text"],
    ["amount", "Cash Amount ($)", "number"],
    ["type", "Cash In or Cash Out", "text"],
    ["date", "Date", "date"]
  ],

  "Supply Chain": [
    ["supplier", "Supplier Name", "text"],
    ["product", "Supplied Flowers", "text"],
    ["quantity", "Quantity", "number"],
    ["cost", "Supply Cost ($)", "number"],
    ["date", "Supply Date", "date"]
  ],

  "Monitoring & Control": [
    ["activity", "Activity", "text"],
    ["responsible", "Responsible Person", "text"],
    ["status", "Status", "text"],
    ["date", "Date", "date"]
  ],

  "Market Research": [
    ["product", "Flower Product", "text"],
    ["competitor", "Competitor", "text"],
    ["marketPrice", "Market Price ($)", "number"],
    ["notes", "Research Notes", "text"]
  ],

  "Customer Service": [
    ["customer", "Customer Name", "text"],
    ["phone", "Phone Number", "text"],
    ["issue", "Customer Message / Issue", "text"],
    ["status", "Status", "text"]
  ],

  "Human Resources": [
    ["name", "Employee Name", "text"],
    ["position", "Job Position", "text"],
    ["phone", "Phone Number", "text"],
    ["salary", "Salary ($)", "number"],
    ["date", "Employment Date", "date"]
  ]
};

function renderGenericPage(page) {
  const records = db[page] || [];
  const columns = fields[page];

  return `
    <div class="toolbar">
      <h2>${escapeHTML(page)}</h2>
      <button onclick="showAddForm()">+ Add New Record</button>
    </div>

    <div class="panel hidden" id="addForm">
      <h3>Add ${escapeHTML(page)} Record</h3>
      <form id="recordForm" class="form-grid">
        ${columns.map(([key, label, type]) => `
          <input
            name="${key}"
            type="${type}"
            placeholder="${label}"
            aria-label="${label}"
            ${type === "number" ? 'min="0" step="0.01"' : ""}
            required
          >
        `).join("")}
        <button type="submit">Save Record</button>
      </form>
    </div>

    <div class="panel">
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>ID</th>
              ${columns.map(c => `<th>${escapeHTML(c[1])}</th>`).join("")}
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            ${records.map(record => `
              <tr>
                <td>${escapeHTML(record.id)}</td>
                ${columns.map(([key]) => `
                  <td>${escapeHTML(record[key])}</td>
                `).join("")}
                <td>
                  <button onclick="deleteRecord('${escapeHTML(record.id)}')">
                    Delete
                  </button>
                </td>
              </tr>
            `).join("") || `
              <tr><td colspan="${columns.length + 2}">No records available.</td></tr>
            `}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// SHOW ADD FORM
function showAddForm() {
  document.getElementById("addForm").classList.toggle("hidden");
}

// SAVE GENERIC RECORD
function saveGenericRecord(event) {
  event.preventDefault();

  const page = currentPage;
  const formData = new FormData(event.target);
  const record = { id: makeId() };

  for (const [key, value] of formData.entries()) {
    record[key] = value;
  }

  db[page].push(record);
  saveData();
}

// DELETE RECORD
function deleteRecord(recordId) {
  if (!confirm("Are you sure you want to delete this record?")) return;

  db[currentPage] = db[currentPage].filter(
    record => record.id !== recordId
  );

  saveData();
}

// FLOWER STOCK PAGE
function flowerStockHTML() {
  const flowers = db["Flower Stock Records"];

  return `
    <div class="toolbar">
      <h2>Flower Stock Records 🌹</h2>
      <button onclick="showAddForm()">+ Add Flower</button>
    </div>

    <div class="panel hidden" id="addForm">
      <h3>Register New Flower</h3>
      <form id="recordForm" class="form-grid">
        <input name="name" placeholder="Flower Name" required>
        <input name="category" placeholder="Category" required>
        <input name="price" type="number" min="0.01" step="0.01" placeholder="Price ($)" required>
        <input name="quantity" type="number" min="0" placeholder="Stock Quantity" required>
        <input name="image" type="url" placeholder="Image URL">
        <button type="submit">Save Flower</button>
      </form>
    </div>

    <div class="flower-grid">
      ${flowers.map(f => `
        <div class="flower-card">
          <img
            src="${escapeHTML(f.image || "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600")}"
            alt="${escapeHTML(f.name)}"
            onerror="this.src='https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600'"
          >
          <div>
            <h3>${escapeHTML(f.name)}</h3>
            <p>Category: ${escapeHTML(f.category)}</p>
            <p>Price: ${money(f.price)}</p>
            <p>Stock: ${escapeHTML(f.quantity)}</p>
            <button onclick="deleteRecord('${escapeHTML(f.id)}')">Delete</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

// FLOWER BILLING
function billingHTML() {
  return `
    <div class="toolbar">
      <h2>Flower Billing 🧾</h2>
      <button onclick="showAddForm()">+ Create Bill</button>
    </div>

    <div class="panel hidden" id="addForm">
      <h3>Create Flower Bill</h3>
      <form id="billForm" class="form-grid">
        <select name="customer" required>
          <option value="">Choose Customer</option>
          ${db.Customers.map(c => `
            <option value="${escapeHTML(c.id)}">${escapeHTML(c.name)}</option>
          `).join("")}
        </select>
        <select name="flower" id="billFlower" required>
          <option value="">Choose Flower</option>
          ${db["Flower Stock Records"].map(f => `
            <option value="${escapeHTML(f.id)}">${escapeHTML(f.name)} - ${money(f.price)} (${f.quantity} available)</option>
          `).join("")}
        </select>
        <input name="quantity" type="number" min="1" placeholder="Quantity" required>
        <input name="date" type="date" required>
        <button type="submit">Create Bill</button>
      </form>
    </div>

    <div class="panel table-wrap">
      <table>
        <thead>
          <tr><th>Bill ID</th><th>Customer</th><th>Flower</th><th>Quantity</th><th>Amount</th><th>Date</th></tr>
        </thead>
        <tbody>
          ${db["Flower Billing"].map(b => `
            <tr>
              <td>${escapeHTML(b.id)}</td>
              <td>${escapeHTML(findCustomer(b.customer)?.name || b.customer)}</td>
              <td>${escapeHTML(findFlower(b.flower)?.name || b.flower)}</td>
              <td>${escapeHTML(b.quantity)}</td>
              <td>${money(b.amount)}</td>
              <td>${escapeHTML(b.date)}</td>
            </tr>
          `).join("") || '<tr><td colspan="6">No bills available.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;
}

// BILL CREATION
function saveBill(event) {
  event.preventDefault();

  const form = new FormData(event.target);
  const flower = findFlower(form.get("flower"));
  const customer = findCustomer(form.get("customer"));
  const quantity = Number(form.get("quantity"));

  if (!flower || !customer) {
    alert("Please register a customer and flower first.");
    return;
  }

  if (quantity < 1 || quantity > Number(flower.quantity)) {
    alert("Not enough flowers in stock.");
    return;
  }

  flower.quantity = Number(flower.quantity) - quantity;

  const bill = {
    id: makeId("BILL"),
    customer: customer.id,
    flower: flower.id,
    quantity,
    amount: Number(flower.price) * quantity,
    date: form.get("date")
  };

  db["Flower Billing"].push(bill);

  db.Payments.push({
    id: makeId("PAY"),
    orderId: bill.id,
    amount: bill.amount,
    method: "Pending",
    status: "Pending"
  });

  saveData();
}

// PAYMENTS PAGE
function paymentsHTML() {
  return `
    <h2>Payments 💳</h2>
    <div class="panel table-wrap">
      <table>
        <thead>
          <tr><th>Payment ID</th><th>Bill ID</th><th>Amount</th><th>Method</th><th>Status</th><th>Action</th></tr>
        </thead>
        <tbody>
          ${db.Payments.map(p => `
            <tr>
              <td>${escapeHTML(p.id)}</td>
              <td>${escapeHTML(p.orderId)}</td>
              <td>${money(p.amount)}</td>
              <td>${escapeHTML(p.method)}</td>
              <td><span class="badge">${escapeHTML(p.status)}</span></td>
              <td>
                ${p.status === "Pending" ? `
                  <button onclick="markPaid('${escapeHTML(p.id)}','Cash')">Cash</button>
                  <button onclick="markPaid('${escapeHTML(p.id)}','Mobile Money')">Mobile Money</button>
                ` : "Completed"}
              </td>
            </tr>
          `).join("") || '<tr><td colspan="6">No payments found.</td></tr>'}
        </tbody>
      </table>
    </div>
  `;
}

function markPaid(paymentId, method) {
  const payment = db.Payments.find(p => p.id === paymentId);
  if (!payment) return;

  payment.method = method;
  payment.status = "Paid";
  saveData();
}

// QR CODE
function qrHTML() {
  return `
    <div class="panel">
      <h2>QR Code Generator</h2>
      <p>Enter a product name, order number or shop information.</p>
      <input id="qrText" placeholder="Enter text for QR code">
      <button onclick="generateQR()">Generate QR Code</button>
      <img id="qrImage" alt="Generated QR Code">
    </div>
  `;
}

function generateQR() {
  const value = document.getElementById("qrText").value.trim();

  if (!value) {
    alert("Please enter text first.");
    return;
  }

  document.getElementById("qrImage").src =
    "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" +
    encodeURIComponent(value);
}

// REPORTS
function reportsHTML() {
  const paid = totalRevenue();
  const stock = db["Flower Stock Records"]
    .reduce((sum, f) => sum + Number(f.quantity), 0);

  return `
    <h2>Business Reports 📊</h2>
    <div class="stats">
      <div class="stat"><span>Flowers</span><strong>${db["Flower Stock Records"].length}</strong></div>
      <div class="stat"><span>Customers</span><strong>${db.Customers.length}</strong></div>
      <div class="stat"><span>Bills</span><strong>${totalOrders()}</strong></div>
      <div class="stat"><span>Paid Revenue</span><strong>${money(paid)}</strong></div>
    </div>
    <div class="panel">
      <h3>Inventory Summary</h3>
      <p>Total flowers in stock: <strong>${stock}</strong></p>
      <p>Pending payments: <strong>${db.Payments.filter(p => p.status === "Pending").length}</strong></p>
      <p>Completed payments: <strong>${db.Payments.filter(p => p.status === "Paid").length}</strong></p>
      <button onclick="exportData()">Download Full Report</button>
    </div>
  `;
}

// ACCOUNTING / FINANCE / CASH SUMMARY
function financialSummary(page) {
  const income = db.Accounting.reduce((s, r) => s + Number(r.income || 0), 0);
  const expenses = db.Accounting.reduce((s, r) => s + Number(r.expense || 0), 0);

  return `
    <div class="panel">
      <h3>${escapeHTML(page)} Overview</h3>
      <p>Recorded paid sales: <strong>${money(totalRevenue())}</strong></p>
      <p>Accounting income entries: <strong>${money(income)}</strong></p>
      <p>Accounting expenses: <strong>${money(expenses)}</strong></p>
      <p>Estimated accounting balance: <strong>${money(income - expenses)}</strong></p>
    </div>
    ${renderGenericPage(page)}
  `;
}

// BALANCE SHEET
function balanceSheetHTML() {
  const assets = db["Balance Sheet"].reduce((s, r) => s + Number(r.assets || 0), 0);
  const liabilities = db["Balance Sheet"].reduce((s, r) => s + Number(r.liabilities || 0), 0);

  return `
    <div class="panel">
      <h3>Balance Sheet Summary</h3>
      <p>Total recorded assets: <strong>${money(assets)}</strong></p>
      <p>Total recorded liabilities: <strong>${money(liabilities)}</strong></p>
      <p>Net assets: <strong>${money(assets - liabilities)}</strong></p>
    </div>
    ${renderGenericPage("Balance Sheet")}
  `;
}

// CUSTOMER SERVICE
function customerServiceHTML() {
  return `
    <div class="panel">
      <h2>Customer Service 💬</h2>
      <p>Register customer questions, complaints and requests.</p>
    </div>
    ${renderGenericPage("Customer Service")}
  `;
}

// EXPORT DATA
function exportData() {
  const blob = new Blob(
    [JSON.stringify(db, null, 2)],
    { type: "application/json" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "udug-flowers-report.json";
  link.click();
  URL.revokeObjectURL(url);
}

// PAGE RENDERER
function renderPage(page) {
  const content = document.getElementById("content");

  if (page === "Dashboard") {
    content.innerHTML = dashboardHTML();
  } else if (page === "Flower Billing") {
    content.innerHTML = billingHTML();
  } else if (page === "Payments") {
    content.innerHTML = paymentsHTML();
  } else if (page === "QR Code") {
    content.innerHTML = qrHTML();
  } else if (page === "Reports") {
    content.innerHTML = reportsHTML();
  } else if (page === "Balance Sheet") {
    content.innerHTML = balanceSheetHTML();
  } else if (page === "Accounting" ||
             page === "Finance" ||
             page === "Cash Management") {
    content.innerHTML = financialSummary(page);
  } else if (page === "Customer Service") {
    content.innerHTML = customerServiceHTML();
  } else if (page === "Flower Stock Records") {
    content.innerHTML = flowerStockHTML();
  } else {
    content.innerHTML = renderGenericPage(page);
  }

  const recordForm = document.getElementById("recordForm");
  if (recordForm) {
    recordForm.addEventListener("submit", saveGenericRecord);
  }

  const billForm = document.getElementById("billForm");
  if (billForm) {
    billForm.addEventListener("submit", saveBill);
  }
}

// INITIALIZE
renderPage("Dashboard");