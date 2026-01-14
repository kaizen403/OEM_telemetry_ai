import express from "express";

const app = express();
const port = process.env.PORT ?? 3001;

app.use(express.json());

app.get("/", (request, response) => {
  response.json({
    service: "oem-telemetry-backend",
    message: "Building OEM telemetry workflows.",
  });
});

app.get("/health", (request, response) => {
  response.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Server listening on ${port}`);
});
