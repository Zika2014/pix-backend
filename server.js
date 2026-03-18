import express from "express";
import axios from "axios";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(cors());

const TOKEN = "APP_USR-1777996193160597-031816-ba8f1e228ae28d5a93265faaa9e95134-348606482";

app.post("/pix", async (req, res) => {
  const { valor } = req.body;

  const response = await axios.post(
    "https://api.mercadopago.com/v1/payments",
    {
      transaction_amount: Number(valor),
      payment_method_id: "pix",
      payer: { email: "teste@test.com" }
    },
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    }
  );

  res.json({
    id: response.data.id,
    qr: response.data.point_of_interaction.transaction_data.qr_code
  });
});

app.get("/status/:id", async (req, res) => {
  const response = await axios.get(
    `https://api.mercadopago.com/v1/payments/${req.params.id}`,
    {
      headers: {
        Authorization: `Bearer ${TOKEN}`
      }
    }
  );

  res.json({ status: response.data.status });
});

app.listen(10000);
