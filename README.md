# Node.js Machine Test 

This project is developed as part of the **Node JS Machine Test – Round 2**. It demonstrates a clean **MVC architecture** using **Node.js, Express, Sequelize, EJS**, and **MySQL (RDBMS)**.

---

## 🛠 Tech Stack

- **Backend:** Node.js, Express.js
- **View Engine:** EJS
- **ORM:** Sequelize
- **Database:** MySQL (RDBMS)
- **Tools:** Nodemon

---

 

---

## 🗄️ Database Design

### Database Name

```
 nimap_machine_test_
```

### Categories Table

```sql
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Products Table

```sql
CREATE TABLE products (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  category_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);
```

---

## 🔗 Relationship

- One **Category** → Many **Products**
- `products.category_id` is a foreign key referencing `categories.id`

---

## ⚙️ Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone <your-github-repo-url>
cd node-machine-test
```

### 2️⃣ Install Dependencies

```bash
npm install
```

### 3️⃣ Configure Database

Update credentials in `config/db.js`:

```js
new Sequelize('machine_test_db', 'root', 'your_password', { ... })
```

Make sure MySQL service is running.

---

### 4️⃣ Run the Application

```bash
npm run dev
```

Server will start at:

```
http://localhost:3000
```

---

## 🌐 Application Routes

- `/` → Redirects to Categories
- `/categories` → Category CRUD
- `/products` → Product CRUD with server-side pagination

## ✅ Features Implemented

- Category Master (CRUD)
- Product Master (CRUD)
- Product–Category relationship
- Server-side pagination
- Clean MVC structure
- RDBMS-based design

---

## 👤 Author

**Prashant Bachche **

---

## 📬 Submission

This project is submitted as part of the **Node JS Machine Test – Nimap Infotech**.
