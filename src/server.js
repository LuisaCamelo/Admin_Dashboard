import express from "express";
import sql from "mssql/msnodesqlv8.js";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log("📁 Carpeta uploads creada");
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Solo se permiten imágenes (jpeg, jpg, png, gif, webp)"));
  }
};

const upload = multer({ storage, fileFilter });

const config = {
  server: "localhost\\SQLEXPRESS",
  database: "DashboardDB",
  driver: "msnodesqlv8",
  options: {
    trustedConnection: true,
    trustServerCertificate: true
  }
};

let pool;

sql.connect(config)
  .then((connection) => {
    pool = connection;
    console.log("✅ Conectado a SQL Server");
  })
  .catch((err) => {
    console.error("❌ Error de conexión:", err);
  });

// ============================================================
// USERS
// ============================================================

app.get("/users", async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Users");
    res.json(result.recordset);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.post("/users", async (req, res) => {
  try {
    const { Name, Email } = req.body;
    await pool.request()
      .input("Name", sql.NVarChar, Name)
      .input("Email", sql.NVarChar, Email)
      .query("INSERT INTO Users (Name, Email) VALUES (@Name, @Email)");
    res.json({ message: "Usuario creado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.put("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { Name, Email } = req.body;
    await pool.request()
      .input("Name", sql.NVarChar, Name)
      .input("Email", sql.NVarChar, Email)
      .input("Id", sql.Int, parseInt(id))
      .query("UPDATE Users SET Name = @Name, Email = @Email WHERE Id = @Id");
    res.json({ message: "Usuario actualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

app.delete("/users/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.request()
      .input("Id", sql.Int, parseInt(id))
      .query("DELETE FROM Users WHERE Id = @Id");
    res.json({ message: "Usuario eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

// ============================================================
// ORDERS
// ============================================================

app.get("/orders", async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Orders");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

app.post("/orders", async (req, res) => {
  try {
    const { Client, DeliveryDate, Adress, Cost, Description } = req.body;

    if (!Client || !DeliveryDate || !Adress || !Cost || !Description) {
      return res.status(400).send("Todos los campos deben ser completados");
    }

    await pool.request()
      .input("Client", sql.NVarChar, Client)
      .input("DeliveryDate", sql.NVarChar, DeliveryDate)
      .input("Adress", sql.NVarChar, Adress)
      .input("Cost", sql.NVarChar, Cost)
      .input("Description", sql.NVarChar, Description)
      .query(`
        INSERT INTO Orders (Client, DeliveryDate, Adress, Cost, Description)
        VALUES (@Client, @DeliveryDate, @Adress, @Cost, @Description)
      `);

    res.json({ message: "Orden creada correctamente" });
  } catch (err) {
    console.error("ERROR REAL:", err);
    res.status(500).send(err.message);
  }
});

app.put("/orders/:id", async (req, res) => {
  try {
    const { Client, DeliveryDate, Adress, Cost, Description } = req.body;
    const { id } = req.params;

    await pool.request()
      .input("Client", sql.NVarChar, Client)
      .input("DeliveryDate", sql.NVarChar, DeliveryDate)
      .input("Adress", sql.NVarChar, Adress)
      .input("Cost", sql.NVarChar, Cost)
      .input("Description", sql.NVarChar, Description)
      .input("OrderId", sql.Int, parseInt(id))  // ✅ OrderId es la PK de la tabla
      .query(`
        UPDATE Orders
        SET Client       = @Client,
            DeliveryDate = @DeliveryDate,
            Adress       = @Adress,
            Cost         = @Cost,
            Description  = @Description
        WHERE OrderId = @OrderId            -- ✅ coincide con la PK real
      `);

    res.json({ message: "Orden actualizada" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar: " + err.message);
  }
});

app.delete("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.request()
      .input("OrderId", sql.Int, parseInt(id))  // ✅ OrderId es la PK de la tabla
      .query("DELETE FROM Orders WHERE OrderId = @OrderId");  // ✅ coincide con la PK real
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// ============================================================
// PRODUCTS
// ============================================================

app.get("/products", async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Products");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

app.post("/products", upload.single("image"), async (req, res) => {
  try {
    const { Name, Price, Stock } = req.body;

    if (!Name || !Price || !Stock) {
      return res.status(400).send("Faltan datos: Name, Price y Stock son requeridos");
    }

    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    await pool.request()
      .input("Name", sql.NVarChar, Name)
      .input("Price", sql.Decimal(10, 2), parseFloat(Price))
      .input("Stock", sql.Int, parseInt(Stock))
      .input("ImageUrl", sql.NVarChar, imageUrl)
      .query(`
        INSERT INTO Products (Name, Price, Stock, ImageUrl)
        VALUES (@Name, @Price, @Stock, @ImageUrl)
      `);

    res.json({ message: "Producto creado correctamente" });
  } catch (err) {
    console.error("ERROR REAL:", err);
    res.status(500).send(err.message);
  }
});

app.put("/products/:id", upload.single("image"), async (req, res) => {
  try {
    const { Name, Price, Stock } = req.body;
    const { id } = req.params;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;

    let query = `
      UPDATE Products
      SET Name  = @Name,
          Price = @Price,
          Stock = @Stock
    `;

    if (imageUrl) {
      query += `, ImageUrl = @ImageUrl`;
    }

    query += ` WHERE Id = @Id`;

    const request = pool.request()
      .input("Name", sql.NVarChar, Name)
      .input("Price", sql.Decimal(10, 2), parseFloat(Price))
      .input("Stock", sql.Int, parseInt(Stock))
      .input("Id", sql.Int, parseInt(id));

    if (imageUrl) {
      request.input("ImageUrl", sql.NVarChar, imageUrl);
    }

    await request.query(query);
    res.json({ message: "Producto actualizado" });
  } catch (err) {
    console.error(err);
    res.status(500).send("Error al actualizar: " + err.message);
  }
});

app.delete("/products/:id", async (req, res) => {
  try {
    const { id } = req.params;
    await pool.request()
      .input("Id", sql.Int, parseInt(id))
      .query("DELETE FROM Products WHERE Id = @Id");
    res.sendStatus(200);
  } catch (err) {
    console.error(err);
    res.status(500).send(err.message);
  }
});

// ============================================================
// MANEJO GLOBAL DE ERRORES
// ============================================================

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError || err.message.includes("imágenes")) {
    return res.status(400).send(err.message);
  }
  next(err);
});

// ============================================================
// SERVER
// ============================================================

app.listen(3001, () => {
  console.log("🚀 Servidor corriendo en puerto 3001");
});
