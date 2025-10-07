import express from "express";
import morgan from "morgan"; // 1. IMPORTE O MORGAN
import productRoutes from "./routes/productRoutes";
import userRoutes from "./routes/userRoutes";
// A importação do seu logger antigo não é mais necessária

const app = express();

// 2. USE O MORGAN COMO MIDDLEWARE
// O formato 'dev' é ótimo para desenvolvimento, pois é colorido e informativo.
app.use(morgan("dev"));

app.use("/products", productRoutes);
app.use("/users", userRoutes);

app.listen(3600, () => {
    console.log("Servidor rodando na porta 3600");
});
