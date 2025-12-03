import { about } from "./about.js";

export const MainApp = function () {
  return `
   <!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="UTF-8">
<title>FlowMax Dashboard</title>

<style>
  body {
    margin: 0;
    padding: 0;
    background: linear-gradient(135deg, #1e1e2f, #2e2e42);
    font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
    color: #fff;
    display: flex;
    min-height: 100vh;
    align-items: center;
    justify-content: center;
  }

  .container {
    width: 380px;
    background: rgba(255, 255, 255, 0.05);
    padding: 28px;
    border-radius: 18px;
    backdrop-filter: blur(14px);
    box-shadow: 0 15px 40px rgba(0,0,0,0.4);
    border: 1px solid rgba(255,255,255,0.1);
  }

  .logo {
    text-align: center;
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 10px;
  }

  .logo span {
    color: #4f8cff;
  }

  /* 🔵 زر ABOUT */
  .about-btn {
    display: block;
    width: 100%;
    padding: 12px;
    margin: 12px 0 20px;
    background: rgba(79, 140, 255, 0.15);
    color: #4f8cff;
    border: 1px solid rgba(79, 140, 255, 0.4);
    border-radius: 10px;
    text-align: center;
    font-size: 16px;
    cursor: pointer;
    text-decoration: none;
    transition: 0.25s ease;
  }

  .about-btn:hover {
    background: rgba(79, 140, 255, 0.3);
    transform: translateY(-3px);
  }

  .status-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 10px;
  }

  .card {
    padding: 16px;
    background: rgba(255,255,255,0.08);
    border-radius: 12px;
    text-align: center;
    transition: 0.2s ease;
    border: 1px solid rgba(255,255,255,0.1);
  }

  .card:hover {
    transform: translateY(-4px);
    background: rgba(255,255,255,0.12);
  }

  .card h2 {
    margin: 0;
    font-size: 20px;
    margin-bottom: 6px;
  }

  .status {
    font-size: 14px;
    padding: 6px 14px;
    border-radius: 999px;
    display: inline-block;
    margin-top: 4px;
  }

  .online {
    background: rgba(0,255,135,0.2);
    color: #00ff87;
    border: 1px solid #00ff87;
  }

  .offline {
    background: rgba(255,0,80,0.2);
    color: #ff3b6f;
    border: 1px solid #ff3b6f;
  }

  .footer {
    margin-top: 28px;
    text-align: center;
    font-size: 12px;
    opacity: 0.5;
  }

</style>
</head>

<body>
  <div class="container">

    <div class="logo">
      <span>Flow</span>Max
    </div>

    <!-- 🔵 زر ABOUT -->
    <a class="about-btn" href="/about">About | حول النظام</a>

    <div class="status-grid">
      
      <div class="card">
        <h2>GH Main</h2>
        <div class="status online">متصل</div>
      </div>

      <div class="card">
        <h2>Connection Broker</h2>
        <div class="status offline">غير متصل</div>
      </div>

      <div class="card">
        <h2>Database</h2>
        <div class="status online">متصل</div>
      </div>

      <div class="card">
        <h2>Vizrt Engine</h2>
        <div class="status offline">غير متصل</div>
      </div>

    </div>

    <div class="footer">© 2025 FlowMax Monitoring</div>
  </div>
</body>
</html>

    `;
};
