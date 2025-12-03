export const about = () => {
    return `
    <!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>About Us</title>

  <style>
    body {
      margin: 0;
      padding: 0;
      background: #f5f7fa;
      font-family: "Segoe UI", sans-serif;
      color: #333;
    }

    .header {
      background: linear-gradient(135deg, #4b6cb7, #182848);
      padding: 40px 20px;
      text-align: center;
      color: white;
    }

    .header h1 {
      margin: 0;
      font-size: 42px;
      font-weight: 700;
    }

    .header p {
      font-size: 18px;
      margin-top: 10px;
      opacity: 0.9;
    }

    .container {
      max-width: 900px;
      margin: 40px auto;
      padding: 20px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 16px rgba(0,0,0,0.08);
    }

    .section {
      margin-bottom: 35px;
    }

    .section h2 {
      margin: 0 0 15px;
      font-size: 28px;
      color: #182848;
    }

    .section p {
      line-height: 1.7;
      font-size: 17px;
    }

    .team {
      display: flex;
      gap: 20px;
      flex-wrap: wrap;
      margin-top: 20px;
    }

    .member {
      flex: 1 1 calc(33% - 20px);
      background: #f1f4f8;
      padding: 15px;
      border-radius: 10px;
      text-align: center;
      box-shadow: 0 4px 8px rgba(0,0,0,0.05);
    }

    .member h3 {
      margin: 10px 0 5px;
    }

    .footer {
      text-align: center;
      padding: 20px;
      margin-top: 40px;
      color: #777;
      font-size: 14px;
    }

    @media (max-width: 768px) {
      .member {
        flex: 1 1 100%;
      }
    }
  </style>
</head>

<body>

  <div class="header">
    <h1>About Our Project</h1>
    <p>Building the next-generation monitoring & automation platform</p>
  </div>

  <div class="container">
    <div class="section">
      <h2>Who We Are</h2>
      <p>
        We are a passionate team dedicated to building modern, fast, and secure
        applications. Our focus is on delivering real-world solutions that
        enhance productivity, improve monitoring, and empower organizations
        with reliable tools and smart automation.
      </p>
    </div>

    <div class="section">
      <h2>Our Mission</h2>
      <p>
        Our mission is to develop powerful and easy-to-use systems that simplify
        operations, deliver deep insights, and support decision-making through
        real-time data, dashboards, and intelligent alerts.
      </p>
    </div>

    <div class="section">
      <h2>Our Team</h2>
      <div class="team">
        <div class="member">
          <h3>Salim</h3>
          <p>Founder & Lead Developer</p>
        </div>
        <div class="member">
          <h3>System</h3>
          <p>AI Assistant & Architect</p>
        </div>
        <div class="member">
          <h3>FlowMax Core</h3>
          <p>Monitoring & Automation Engine</p>
        </div>
      </div>
    </div>
  </div>

  <div class="footer">
    © 2025 FlowMax Team — All Rights Reserved
  </div>

</body>
</html>
`
}