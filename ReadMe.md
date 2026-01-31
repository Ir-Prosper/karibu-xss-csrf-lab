Karibu Security Lab: XSS & CSRF Demonstration

📌 Overview
This project demonstrates two common web vulnerabilities Cross-Site Scripting (XSS) and Cross-Site Request Forgery (CSRF) In both insecure and secure modes. It is designed as a classroom exercise to help students understand how attacks work and how to defend against them.

👥 Team Members
Prosper IRAKOZE – Team Leader
Maombi Racheal
Chol John Arok
Mazin Ahmed Ibrahim
Abraham Haile Araya
Panom Michael Makuei
Clarisse Baroni
Ajok Hanin Ajang
Patrick Hassan

🚀 Features
XSS Demo
Insecure mode: raw input stored and displayed → malicious script executes.
Secure mode: input sanitized and output escaped → script shown as harmless text.

CSRF Demo
Insecure mode: checkout accepts any request → attacker can forge payment.
Secure mode: checkout requires CSRF token → forged requests are blocked.

🛠️ Setup Instructions
1. Clone the repository
git clone https://github.com/Ir-Prosper/karibu-xss-csrf-lab.git
cd karibu-security-lab