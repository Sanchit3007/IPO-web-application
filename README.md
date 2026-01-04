# 🚀 IPO Dashboard & Portfolio Manager

A full-stack web application built with the **MERN Stack** that allows users to track Initial Public Offerings (IPOs) and simulates the investment process. Users can view details, apply for IPOs (Buy), and manage their portfolio by withdrawing bids (Sell).

## 🛠️ Tech Stack
* **Frontend:** React.js, CSS
* **Backend:** Node.js, Express.js
* **Database:** MongoDB
* **HTTP Client:** Axios

## ✨ Key Features

### 1. 📊 IPO Dashboard (Public View)
* View a list of **Upcoming**, **Open**, and **Closed** IPOs.
* Color-coded status badges for quick identification.

### 2. 👨‍💼 Admin Panel (CRUD Operations)
* **Add IPOs:** Form to input Company Name, Price Band, Issue Size, and Dates.
* **Edit IPOs:** Update details for any existing IPO.
* **Delete IPOs:** Remove entries with a safety confirmation popup.

### 3. 💼 Portfolio & Trading Simulation (New!)
* **Apply (Buy):** Users can click "Apply Now" to place a bid.
    * Includes a pop-up modal to enter **Lot Quantity** and **Bid Price**.
    * Automatically calculates total investment amount.
* **My Portfolio:** A dedicated section to view all active applications.
* **Withdraw (Sell):** Users can cancel/withdraw their application from the portfolio table.

## 💻 How to Run Locally

### Prerequisites
* Node.js installed
* MongoDB installed and running locally

### 1. Clone the Repository
```bash
git clone [https://github.com/Sanchit3007/IPO-web-application.git](https://github.com/Sanchit3007/IPO-web-application.git)
cd ipo-web-app