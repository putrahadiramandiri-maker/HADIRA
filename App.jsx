import React, { useState } from 'react'

const PRODUCTS = [
  { id: 1, name: 'Single Float', price: 1600000, img: '/images/pricelist_1.jpg' },
  { id: 2, name: 'Jetraider Body', price: 4500000, img: '/images/pricelist_2.jpg' },
  { id: 3, name: 'Jetraider Front', price: 5500000, img: '/images/pricelist_3.jpg' },
  { id: 4, name: 'Short Pin', price: 220000, img: '/images/pricelist_4.jpg' },
  { id: 5, name: 'Short Bolt Nut', price: 220000, img: '/images/pricelist_5.jpg' },
]

export default function App(){
  const [view, setView] = useState('home')
  const [cart, setCart] = useState([])
  const [gallery, setGallery] = useState([])

  const addToCart = (p) => {
    setCart([...cart, p])
    // simple notification
    toast(`${p.name} ditambahkan ke keranjang`)
  }
  const removeFromCart = (idx) => {
    const c = [...cart]
    c.splice(idx,1)
    setCart(c)
    toast('Item dihapus dari keranjang')
  }
  const checkout = () => {
    if(cart.length === 0){ toast('Keranjang kosong'); return }
    const total = cart.reduce((s,i)=>s+i.price,0)
    const body = encodeURIComponent(
      'Halo PT Putra Hadira Mandiri,%0A%0ASaya ingin memesan:%0A' +
      cart.map(it=>`- ${it.name}: Rp ${it.price.toLocaleString()}`).join('%0A') +
      `%0A%0ATotal: Rp ${total.toLocaleString()}%0A%0AAlamat pengiriman: ...`
    )
    window.location.href = `mailto:putrahadiramandiri@gmail.com?subject=Checkout Pesanan Kubus Apung&body=${body}`
  }

  const handleUpload = (e) => {
    const files = Array.from(e.target.files)
    const urls = files.map(f=>URL.createObjectURL(f))
    setGallery([...gallery, ...urls])
    toast(`${files.length} foto berhasil diunggah`)
  }

  return (
    <div className="site">
      <header className="topnav">
        <div className="brand">HADIRA.ID</div>
        <nav>
          <button onClick={()=>setView('home')}>Beranda</button>
          <button onClick={()=>setView('products')}>Produk</button>
          <button onClick={()=>setView('gallery')}>Galeri</button>
          <button onClick={()=>setView('contact')}>Kontak</button>
        </nav>
        <div className="contact">
          <a href="https://wa.me/628115530788" target="_blank" rel="noreferrer">WA: 08115530788</a>
        </div>
      </header>

      <main>
        {view==='home' && (
          <section className="hero">
            <h1>PT PUTRA HADIRA MANDIRI</h1>
            <p className="slogan">Solusi Dermaga & Kubus Apung — Kuat, Tahan Lama, Profesional</p>
            <div className="hero-actions">
              <a className="btn" href="mailto:putrahadiramandiri@gmail.com">Checkout via Email</a>
              <a className="btn-outline" href="https://wa.me/628115530788" target="_blank" rel="noreferrer">Chat WA</a>
            </div>
          </section>
        )}

        {view==='products' && (
          <section className="products">
            <h2>Produk</h2>
            <div className="grid">
              {PRODUCTS.map(p=>(
                <div className="card" key={p.id}>
                  <img src={p.img} alt={p.name}/>
                  <div className="card-body">
                    <h3>{p.name}</h3>
                    <p className="price">Rp {p.price.toLocaleString()}</p>
                    <button className="btn" onClick={()=>addToCart(p)}>Tambah ke Keranjang</button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {view==='gallery' && (
          <section className="gallery">
            <h2>Galeri Hasil Pemasangan</h2>
            <div className="upload-row">
              <label className="upload-btn">
                Upload Foto
                <input type="file" multiple accept="image/*" onChange={handleUpload} />
              </label>
            </div>
            <div className="grid-grid">
              {gallery.length===0 ? <p className="muted">Belum ada foto yang diunggah.</p> :
                gallery.map((g,i)=> <img key={i} src={g} alt={'p'+i} className="galimg"/>)
              }
            </div>
          </section>
        )}

        {view==='contact' && (
          <section className="contact-page">
            <h2>Kontak & Alamat</h2>
            <p>PT PUTRA HADIRA MANDIRI</p>
            <p>Jl. Perumahan Sungai Keledang Mas Blok BX No. 12, Samarinda, Kalimantan Timur</p>
            <p>Email: putrahadiramandiri@gmail.com</p>
            <p>WA: <a href="https://wa.me/628115530788" target="_blank" rel="noreferrer">08115530788</a></p>
            <div className="map-wrap">
              <a href="https://maps.google.com/?q=-0.502106,117.153709" target="_blank" rel="noreferrer">Lihat di Google Maps</a>
            </div>
          </section>
        )}
      </main>

      <aside className="floating-cart">
        <h4>Keranjang ({cart.length})</h4>
        {cart.length===0 ? <p className="muted">Belum ada item.</p> :
          <div>
            {cart.map((it,idx)=>(
              <div className="cart-row" key={idx}>
                <span>{it.name}</span>
                <button className="del" onClick={()=>removeFromCart(idx)}>Hapus</button>
              </div>
            ))}
            <p className="total">Total: Rp {cart.reduce((s,i)=>s+i.price,0).toLocaleString()}</p>
            <button className="btn" onClick={checkout}>Checkout via Email</button>
          </div>
        }
      </aside>

      <footer className="site-footer">
        <div>
          <strong>PT PUTRA HADIRA MANDIRI</strong>
          <div>Jl. Perumahan Sungai Keledang Mas Blok BX No. 12, Samarinda, Kalimantan Timur</div>
          <div><a href="https://maps.google.com/?q=-0.502106,117.153709" target="_blank" rel="noreferrer">Google Maps</a></div>
        </div>
        <div className="logo-txt">HADIRA.ID</div>
      </footer>

      <div id="toasts" className="toasts"></div>
    </div>
  )
}

/* Simple toast helper (DOM) */
function toast(msg){
  const t = document.createElement('div')
  t.className = 'toast'
  t.innerText = msg
  const container = document.getElementById('toasts')
  container.appendChild(t)
  setTimeout(()=>{ t.style.opacity = '0'; setTimeout(()=>t.remove(),500)}, 2500)
}
