# Mini ERP + CRM Operations Portal — API Documentation

## 1. API Overview

The Mini ERP + CRM Operations Portal exposes RESTful APIs for authentication, dashboard data, customer management, product management, challan management, follow-ups, and stock operations.

### Production Base URL

```text
https://mini-erp-crm-ppjp.onrender.com/api
```

### API Format

* Protocol: HTTPS
* Architecture: REST
* Data Format: JSON
* Authentication: JWT Bearer Token
* Database Access: Prisma ORM

---

# 2. Authentication

## Login

Authenticates a user and returns a JWT token.

### Endpoint

```http
POST /auth/login
```

### Full Production URL

```text
https://mini-erp-crm-ppjp.onrender.com/api/auth/login
```

### Request Body

```json
{
  "email": "admin@erp.com",
  "password": "Password123"
}
```

### Successful Response

```json
{
  "token": "JWT_TOKEN",
  "user": {
    "id": "user-id",
    "name": "Admin User",
    "email": "admin@erp.com",
    "role": "ADMIN"
  }
}
```

### Authentication Header

For protected endpoints, include the returned JWT token:

```http
Authorization: Bearer <JWT_TOKEN>
```

---

# 3. User Roles

The application supports the following roles:

| Role      | Description                                       |
| --------- | ------------------------------------------------- |
| ADMIN     | Full administrative access                        |
| SALES     | Customer, follow-up, and sales-related operations |
| WAREHOUSE | Product and inventory-related operations          |
| ACCOUNTS  | Access to permitted dashboard and challan data    |

---

# 4. Dashboard APIs

## Get Dashboard Data

Returns dashboard information for the authenticated user.

### Endpoint

```http
GET /dashboard
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES
* WAREHOUSE
* ACCOUNTS

### Headers

```http
Authorization: Bearer <JWT_TOKEN>
```

---

# 5. Customer APIs

## Get All Customers

### Endpoint

```http
GET /customers
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

---

## Get Customer by ID

### Endpoint

```http
GET /customers/:id
```

### Example

```http
GET /customers/123
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES
* WAREHOUSE

---

## Create Customer

### Endpoint

```http
POST /customers
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

### Example Request

```json
{
  "name": "ABC Enterprises",
  "phone": "9876543210",
  "email": "contact@example.com"
}
```

> The exact request fields depend on the application's customer schema.

---

## Update Customer

### Endpoint

```http
PUT /customers/:id
```

### Example

```http
PUT /customers/123
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

---

## Delete Customer

### Endpoint

```http
DELETE /customers/:id
```

### Example

```http
DELETE /customers/123
```

### Authentication

Required.

### Authorized Roles

* ADMIN

---

# 6. Product APIs

## Get All Products

### Endpoint

```http
GET /products
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE

---

## Get Product by ID

### Endpoint

```http
GET /products/:id
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE
* SALES

---

## Create Product

### Endpoint

```http
POST /products
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE

### Example Request

```json
{
  "name": "Product Name",
  "sku": "PROD-001",
  "price": 1000,
  "stock": 50
}
```

> The exact request fields depend on the application's product schema.

---

## Update Product

### Endpoint

```http
PUT /products/:id
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE

---

## Delete Product

### Endpoint

```http
DELETE /products/:id
```

### Authentication

Required.

### Authorized Roles

* ADMIN

---

# 7. Challan APIs

Challans are used to manage operational transaction documents.

## Create Challan

### Endpoint

```http
POST /challans
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

---

## Get All Challans

### Endpoint

```http
GET /challans
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES
* WAREHOUSE
* ACCOUNTS

---

## Confirm Challan

### Endpoint

```http
PATCH /challans/:id/confirm
```

### Example

```http
PATCH /challans/123/confirm
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

---

## Cancel Challan

### Endpoint

```http
PATCH /challans/:id/cancel
```

### Example

```http
PATCH /challans/123/cancel
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

---

# 8. Follow-up APIs

Follow-ups are associated with customers and are used to record customer communication and future actions.

## Create Follow-up

### Endpoint

```http
POST /followups
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

### Example Request

```json
{
  "customerId": "customer-id",
  "notes": "Follow up regarding quotation",
  "nextFollowUpDate": "2026-07-30"
}
```

> The exact request fields depend on the application's follow-up schema.

---

## Get Customer Follow-ups

### Endpoint

```http
GET /followups/customer/:customerId
```

### Example

```http
GET /followups/customer/123
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* SALES

---

# 9. Stock APIs

Stock APIs are used to record inventory movement.

## Stock In

Records incoming stock.

### Endpoint

```http
POST /stock/in
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE

### Example Request

```json
{
  "productId": "product-id",
  "quantity": 50
}
```

---

## Stock Out

Records outgoing stock.

### Endpoint

```http
POST /stock/out
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE

### Example Request

```json
{
  "productId": "product-id",
  "quantity": 10
}
```

---

## Get Stock Movements

Returns stock movement records.

### Endpoint

```http
GET /stock/movements
```

### Authentication

Required.

### Authorized Roles

* ADMIN
* WAREHOUSE

---

# 10. Authentication and Authorization

The application uses JWT-based authentication.

### Authentication Flow

```text
User Login
    ↓
Email and Password Verification
    ↓
Password Comparison using bcrypt
    ↓
JWT Token Generation
    ↓
Token Returned to Frontend
    ↓
Token Sent with Protected API Requests
    ↓
Authentication Middleware Verification
    ↓
Role-Based Authorization
    ↓
Controller Execution
```

### Authorization Header

```http
Authorization: Bearer <JWT_TOKEN>
```

Requests without a valid token are rejected.

Users are also authorized based on their assigned role.

For example:

```text
ADMIN
SALES
WAREHOUSE
ACCOUNTS
```

Different roles have access to different API operations.

---

# 11. API Response Status Codes

| Status Code | Meaning                                |
| ----------- | -------------------------------------- |
| 200         | Request successful                     |
| 201         | Resource successfully created          |
| 400         | Bad request                            |
| 401         | Authentication failed or token missing |
| 403         | Insufficient permissions               |
| 404         | Resource not found                     |
| 500         | Internal server error                  |

---

# 12. Demo Login Credentials

| Role      | Email                                         | Password    |
| --------- | --------------------------------------------- | ----------- |
| Admin     | [admin@erp.com](mailto:admin@erp.com)         | Password123 |
| Sales     | [sales@example.com](mailto:sales@erp.com)         | Password123 |
| Warehouse | [warehouse@example.com](mailto:warehouse@erp.com) | Password123 |
| Accounts  | [accounts@example.com](mailto:accounts@erp.com)   | Password123 |

---

# 13. Production API URL

```text
https://mini-erp-crm-ppjp.onrender.com/api
```

The API is deployed using Render and communicates with the PostgreSQL database through Prisma ORM.

---

## Note

Request and response fields may vary depending on the validation schemas and database models implemented in the backend. The endpoint paths, HTTP methods, authentication requirements, and role permissions documented above correspond to the application's configured Express routes.
