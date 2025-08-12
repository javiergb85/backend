# React Beer E-Commerce Backend Challenge

This is a simple Node.js backend server created for the React E-Commerce Challenge. It provides two API endpoints to serve product and stock information.

This server is built using only Node.js's built-in `http` module, without the use of any web frameworks like Express.js.

---

## Prerequisites

- Node.js (version 14 or higher)

---

## Installation

1.  Clone or download this repository.
2.  Navigate to the `backend` directory in your terminal.
3.  Install the necessary dependencies by running the following command:

```bash
npm install

```

## Running the Server

```bash
npm start

```

## ⚙️ API Endpoints

### Get All Products

* **URL:** `http://localhost:3000/api/products`
* **Method:** `GET`
* **Description:** `Returns a list of all available products with their details`

### Get Stock and Price for a SKU

* **URL:** `http://localhost:3000/api/stock-price/[sku]`
* **Method:** `GET`
* **Description:** `Returns the stock quantity and price (in dollars) for a specific product size-variant, identified by its SKU`
* **Example Request:** `http://localhost:3000/api/stock-price/10041`

---

## 🚀 Technologies Used

* **Node.js:** A JavaScript runtime environment that allows you to build server-side applications. It is the foundation on which your backend runs.
* **http:** Node.js's built-in module used to create web servers and handle HTTP requests directly. It's the core module that manages your API's requests and responses.
* **cors:** A Node.js package that handles Cross-Origin Resource Sharing requests. This enables a web browser (like your React frontend) to communicate with your server, which is running on a different domain or port.


---