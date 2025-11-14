import express from "express";
const app = express();
app.use(express.json());

let buku = [
    {id: 1, nama: "rapunzel", pinjam: ""},
    {id: 2, nama: "bawang merah dan bawang putih", pinjam: ""},
    {id: 4, nama: "maling kundang", pinjam: ""},
    {id: 5, nama: "roti tawar", pinjam: ""},
]
// Method GET
app.get("/users", (req, res) => {
  res.status(200).json({ msg: "Succes", data: buku });
});

// Method PUT
app.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { nama } = req.body;
  const { pinjam } = req.body;

  const index = buku.findIndex((item) => item.id == id);

  if (index === -1) {
    return res.status(404).json({ msg: `buku udah dipinjem` });
  }

  buku[index] = {
    id: Number(id),
    nama,
    pinjam: pinjam,
  };

  res.status(200).json({ msg: `buku udah dipinjem sama orang`, data: buku[index] });
});

// Method DELETE
app.delete("/users/:id", (req, res) => {
  const { id } = req.params;
  let index = id - 1;
  buku.splice(index, 1);

  res.status(200).json({ msg: `data sudah dihapus` });
});

app.listen(5500, () => {
  console.log("Pesan Ini Jalan Di Port 5500");
});
