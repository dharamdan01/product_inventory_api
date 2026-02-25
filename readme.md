# 📦 Product Inventory API

A robust RESTful API built for modern inventory management. This project focuses on the "Engine"—ensuring that the data flow is secure, validated, and predictable.

## 🚀 Why I Built This
I built this project **"API-First."** I spent my time in **Postman** rather than a browser, ensuring that every HTTP request returns the correct status code and the JSON structure is perfectly optimized for any frontend to consume.

## ✨ Key Features
- **Strict Validation:** Prevents bad data (like negative prices or empty names) from hitting the database.
- **RESTful Architecture:** Follows industry standards for URL naming and HTTP methods.
- **Centralized Error Handling:** Instead of the server crashing, it returns human-readable JSON error messages (400, 404, 500).
- **Postman Ready:** Fully tested via Postman collections.

## 📡 API Endpoints
| Method | Endpoint | Description |
| :--- | :--- | :--- |
| **GET** | `/inventory -api/products` | Fetch all products |
| **POST** | `/inventory -api/products` | Create a new product (Validated) |
| **PUT** | `/inventory -api/products/:id` | Update product details |
| **DELETE** | `/inventory -api/products/:id` | Delete a product |

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (with Mongoose)
- **Testing:** Postman
