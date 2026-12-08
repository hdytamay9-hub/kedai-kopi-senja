
"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Mengambil produk dari database
  async function fetchProducts() {
    try {
      const response = await fetch("/api/products");
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal mengambil produk.");
      }

      setProducts(data);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  // Menyimpan produk ke database
  async function addProduct(e) {
    e.preventDefault();

    if (!name.trim() || !price || Number(price) <= 0) {
      alert("Nama dan harga produk harus diisi dengan benar.");
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          price: Number(price),
          description,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal menyimpan produk.");
      }

      setProducts((previous) => [...previous, data]);

      setName("");
      setPrice("");
      setDescription("");

      alert("Produk berhasil disimpan!");
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  }

  return (
    <main className="container">
      <header className="header">
        <div>
          <p className="eyebrow">KATALOG PRODUK</p>
          <h1>Kedai Kopi Senja</h1>
          <p className="subtitle">
            Kopi dan camilan rumahan dengan cita rasa terbaik. Versi Preview.
          </p>
        </div>
        <div className="coffee-icon">☕</div>
      </header>

      <section className="content">
        <div className="form-card">
          <h2>Tambah Produk</h2>
          <p className="form-subtitle">
            Masukkan informasi produk kedai kopi.
          </p>

          <form onSubmit={addProduct}>
            <label>Nama Produk</label>
            <input
              type="text"
              placeholder="Contoh: Kopi Tubruk"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Harga (Rp)</label>
            <input
              type="number"
              placeholder="15000"
              min="1"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />

            <label>Deskripsi</label>
            <textarea
              placeholder="Keterangan singkat produk"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <button type="submit" disabled={saving}>
              {saving ? "Menyimpan..." : "Simpan Produk"}
            </button>
          </form>
        </div>

        <div className="product-section">
          <div className="section-heading">
            <div>
              <h2>Daftar Produk</h2>
              <p>Produk yang tersedia di Kedai Kopi Senja</p>
            </div>
            <span className="product-count">
              {products.length} produk
            </span>
          </div>

          <div className="product-list">
            {loading ? (
              <p className="empty">Memuat produk...</p>
            ) : (
              <>
                {products.map((product) => (
                  <div className="product-item" key={product.id}>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                    </div>
                    <strong>{formatRupiah(product.price)}</strong>
                  </div>
                ))}

                {products.length === 0 && (
                  <p className="empty">Belum ada produk.</p>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>
          Dibuat oleh: AMARULLAH HIDAYAT | NIM: 221011750011
        </p>
        <p>Tugas Cloud Computing - PaaS Vercel</p>
      </footer>
    </main>
  );
}
