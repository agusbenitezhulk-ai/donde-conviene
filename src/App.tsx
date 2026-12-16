import { useEffect, useMemo, useRef, useState } from 'react';
import { BrowserMultiFormatReader } from '@zxing/browser';
import { Camera, CameraOff, Search, Plus, Minus, Trash2, ShoppingBasket, ScanBarcode, ImagePlus, MapPin, Users, CheckCircle2, X, Store } from 'lucide-react';

type Product = { id: string; name: string; brand: string; barcode: string; unit: string; category: string };
type CartLine = { product: Product; quantity: number; price: number };
type PriceEntry = { id: string; productId: string; store: string; price: number; date: string; source: string };

const products: Product[] = [
  { id: 'p1', name: 'Leche entera', brand: 'La Serenísima', barcode: '7790742001201', unit: '1 litro', category: 'Lácteos' },
  { id: 'p2', name: 'Aceite de girasol', brand: 'Cocinero', barcode: '7790070410109', unit: '900 ml', category: 'Almacén' },
  { id: 'p3', name: 'Yerba mate', brand: 'Playadito', barcode: '7793704000012', unit: '1 kg', category: 'Almacén' },
  { id: 'p4', name: 'Arroz largo fino', brand: 'Gallo', barcode: '7790070410208', unit: '1 kg', category: 'Almacén' },
  { id: 'p5', name: 'Azúcar', brand: 'Ledesma', barcode: '7790070400011', unit: '1 kg', category: 'Almacén' },
  { id: 'p6', name: 'Detergente', brand: 'Ala', barcode: '7791290012345', unit: '500 ml', category: 'Limpieza' }
];
// Valores ficticios para demostrar la interfaz. No representan precios vigentes de comercios.
const demoPrices: PriceEntry[] = [
  { id: 'a1', productId: 'p1', store: 'Supermercado Norte', price: 1450, date: '16/12/2026', source: 'Demostración' },
  { id: 'a2', productId: 'p1', store: 'Mercado Central', price: 1390, date: '16/12/2026', source: 'Demostración' },
  { id: 'a3', productId: 'p2', store: 'Supermercado Norte', price: 2850, date: '16/12/2026', source: 'Demostración' },
  { id: 'a4', productId: 'p2', store: 'Mercado Central', price: 2690, date: '16/12/2026', source: 'Demostración' },
  { id: 'a5', productId: 'p3', store: 'Supermercado Norte', price: 3200, date: '16/12/2026', source: 'Demostración' },
  { id: 'a6', productId: 'p3', store: 'Mercado Central', price: 3350, date: '16/12/2026', source: 'Demostración' }
];
const money = (n: number) => n.toLocaleString('es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 });
const readSaved = <T,>(key: string, fallback: T): T => { try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) as T : fallback; } catch { return fallback; } };

export default function App() {
  const [query, setQuery] = useState('');
  const [cart, setCart] = useState<CartLine[]>(() => readSaved('dc-cart', []));
  const [entries, setEntries] = useState<PriceEntry[]>(() => readSaved('dc-prices', demoPrices));
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [barcode, setBarcode] = useState('');
  const [showScanner, setShowScanner] = useState(false);
  const [photoName, setPhotoName] = useState('');
  const [notice, setNotice] = useState('');
  const [showContribution, setShowContribution] = useState(false);
  const [store, setStore] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const videoRef = useRef<HTMLVideoElement>(null);
  const controlsRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => { localStorage.setItem('dc-cart', JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem('dc-prices', JSON.stringify(entries)); }, [entries]);
  useEffect(() => () => { controlsRef.current?.stop(); }, []);

  const filtered = useMemo(() => products.filter(p => (p.name + ' ' + p.brand + ' ' + p.barcode).toLowerCase().includes(query.toLowerCase())), [query]);
  const total = cart.reduce((sum, line) => sum + line.price * line.quantity, 0);
  const addProduct = (product: Product) => {
    const prices = entries.filter(e => e.productId === product.id);
    const price = prices.length ? Math.min(...prices.map(e => e.price)) : 0;
    setCart(old => { const found = old.find(x => x.product.id === product.id); return found ? old.map(x => x.product.id === product.id ? { ...x, quantity: x.quantity + 1 } : x) : [...old, { product, quantity: 1, price }]; });
    setNotice(price ? product.name + ' agregado al carrito' : 'Producto agregado. Cargá un precio para calcular el total.');
    setTimeout(() => setNotice(''), 3000);
  };
  const lookupBarcode = (value: string) => {
    const code = value.trim();
    const product = products.find(p => p.barcode === code);
    if (product) { setActiveProduct(product); setQuery(''); setBarcode(''); setShowScanner(false); controlsRef.current?.stop(); }
    else setNotice('Todavía no tenemos ese código. Podés buscar el producto o aportar sus datos.');
  };
  const startScanner = async () => {
    setShowScanner(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 80));
      const reader = new BrowserMultiFormatReader();
      const devices = await reader.listVideoInputDevices();
      const deviceId = devices[devices.length - 1]?.deviceId;
      const controls = await reader.decodeFromVideoDevice(deviceId, videoRef.current!, (result) => { if (result) lookupBarcode(result.getText()); });
      controlsRef.current = controls;
    } catch { setNotice('No pudimos abrir la cámara. Revisá los permisos o ingresá el código manualmente.'); setShowScanner(false); }
  };
  const updateQuantity = (id: string, delta: number) => setCart(old => old.map(line => line.product.id === id ? { ...line, quantity: Math.max(1, line.quantity + delta) } : line));
  const updatePrice = (id: string, price: number) => setCart(old => old.map(line => line.product.id === id ? { ...line, price } : line));
  const contribute = () => {
    if (!activeProduct || !store.trim() || !Number(newPrice) || Number(newPrice) <= 0) return;
    const entry = { id: crypto.randomUUID(), productId: activeProduct.id, store: store.trim(), price: Number(newPrice), date: new Date().toLocaleDateString('es-AR'), source: 'Aporte local (sin verificar)' };
    setEntries(old => [...old, entry]);
    setCart(old => old.map(line => line.product.id === activeProduct.id ? { ...line, price: Number(newPrice) } : line));
    setShowContribution(false); setStore(''); setNewPrice('');
    setNotice('Aporte guardado en este dispositivo. Aún no se comparte con otros usuarios.'); setTimeout(() => setNotice(''), 4000);
  };
  const photoPicked = (file?: File) => { if (file) { setPhotoName(file.name); setNotice('Foto cargada. La identificación automática con IA se conectará en la siguiente etapa; por ahora buscá y confirmá el producto.'); } };

  return <div className="app-shell">
    <header className="topbar"><div className="brand-mark">¿DC?</div><div className="brand-copy"><strong>¿Dónde Conviene?</strong><span>Comprá mejor, gastá menos.</span></div><span className="location"><MapPin size={15}/> Argentina</span></header>
    <main>
      <section className="hero"><div><span className="eyebrow">TU COMPRA, BAJO CONTROL</span><h1>Antes de llegar a la caja,<br/><em>ya sabés cuánto gastaste.</em></h1><p>Buscá, escaneá y compará precios. La comunidad nos ayuda a encontrar dónde conviene.</p></div><div className="hero-icon"><ShoppingBasket size={54}/></div></section>
      <section className="search-panel">
        <div className="section-heading"><div><span className="eyebrow">ENCONTRÁ PRODUCTOS</span><h2>¿Qué estás buscando?</h2></div><span className="soft-tag"><Users size={14}/> Precios colaborativos</span></div>
        <div className="search-box"><Search size={20}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Producto, marca o código de barras..." aria-label="Buscar productos"/></div>
        <div className="action-row"><button className="primary-btn" onClick={startScanner}><ScanBarcode size={18}/> Escanear código</button><label className="secondary-btn"><ImagePlus size={18}/> Foto del producto<input type="file" accept="image/*" capture="environment" hidden onChange={e=>photoPicked(e.target.files?.[0])}/></label></div>
        {photoName && <p className="subtle">Foto seleccionada: {photoName}</p>}
        {showScanner && <div className="scanner"><div className="scanner-head">Apuntá al código de barras <button className="icon-btn" onClick={()=>{controlsRef.current?.stop();setShowScanner(false);}} aria-label="Cerrar cámara"><X/></button></div><video ref={videoRef}/><p>Si no funciona, ingresá el número manualmente abajo.</p></div>}
        <form className="barcode-form" onSubmit={e=>{e.preventDefault();lookupBarcode(barcode);}}><input value={barcode} onChange={e=>setBarcode(e.target.value)} placeholder="Ingresar código manualmente"/><button className="secondary-btn" type="submit">Buscar código</button></form>
        {query && <div className="results">{filtered.length ? filtered.map(p=><button className="product-result" key={p.id} onClick={()=>setActiveProduct(p)}><div className="product-avatar">{p.name.slice(0,1)}</div><div><strong>{p.name}</strong><span>{p.brand} · {p.unit}</span></div><Plus size={19}/></button>) : <p className="subtle">No encontramos ese producto en el catálogo inicial. Probá con otra búsqueda.</p>}</div>}
      </section>
      <section className="content-grid">
        <div className="cart-panel"><div className="section-heading"><div><span className="eyebrow">TU LISTA EN CURSO</span><h2>Mi carrito <span className="count">{cart.reduce((s,x)=>s+x.quantity,0)}</span></h2></div><ShoppingBasket className="heading-icon"/></div>
          {cart.length ? <div className="cart-list">{cart.map(line=><div className="cart-line" key={line.product.id}><div className="line-main"><strong>{line.product.name}</strong><span>{line.product.brand} · {line.product.unit}</span><label>Precio unitario <input type="number" min="0" value={line.price || ''} placeholder="Ingresar $" onChange={e=>updatePrice(line.product.id, Number(e.target.value))}/></label></div><div className="line-controls"><div className="quantity"><button onClick={()=>updateQuantity(line.product.id,-1)} aria-label="Restar"><Minus size={14}/></button><b>{line.quantity}</b><button onClick={()=>updateQuantity(line.product.id,1)} aria-label="Sumar"><Plus size={14}/></button></div><strong>{money(line.price*line.quantity)}</strong><button className="remove-btn" onClick={()=>setCart(old=>old.filter(x=>x.product.id!==line.product.id))} aria-label="Quitar producto"><Trash2 size={16}/></button></div></div>)}</div> : <div className="empty-cart"><ShoppingBasket size={34}/><strong>Tu carrito está esperando</strong><span>Buscá o escaneá un producto para empezar.</span></div>}
          <div className="total-row"><span>Total estimado</span><strong>{money(total)}</strong></div><p className="fine-print">El total se calcula con los precios que cargaste o con los datos disponibles. Confirmá los importes en el comercio.</p>
        </div>
        <aside className="community-panel"><div className="section-heading"><div><span className="eyebrow">INTELIGENCIA COLECTIVA</span><h2>Precios encontrados</h2></div><Users className="heading-icon"/></div>
          {activeProduct ? <><div className="selected-product"><span>PRODUCTO SELECCIONADO</span><strong>{activeProduct.name}</strong><small>{activeProduct.brand} · {activeProduct.unit}</small></div><div className="price-list">{entries.filter(e=>e.productId===activeProduct.id).sort((a,b)=>a.price-b.price).map(e=><div className="price-entry" key={e.id}><div><strong>{e.store}</strong><span>{e.date} · {e.source}</span></div><b>{money(e.price)}</b></div>)}</div><button className="primary-btn full" onClick={()=>addProduct(activeProduct)}><Plus size={17}/> Agregar al carrito</button><button className="secondary-btn full" onClick={()=>setShowContribution(true)}><Users size={17}/> Aportar un precio</button></> : <div className="empty-state"><Store size={30}/><strong>Elegí un producto</strong><span>Vas a ver los precios disponibles y podrás aportar uno nuevo.</span></div>}
        </aside>
      </section>
      <section className="trust-strip"><CheckCircle2 size={19}/><p><strong>La comunidad construye la información.</strong> Cada precio debe mostrar dónde y cuándo fue observado. Los datos de esta demo son ilustrativos.</p></section>
    </main>
    <footer>¿Dónde Conviene? <span>Primera versión de trabajo · Argentina</span></footer>
    {notice && <div className="toast" role="status">{notice}<button onClick={()=>setNotice('')}><X size={15}/></button></div>}
    {showContribution && activeProduct && <div className="modal-backdrop" onClick={()=>setShowContribution(false)}><form className="modal" onSubmit={e=>{e.preventDefault();contribute();}} onClick={e=>e.stopPropagation()}><button type="button" className="modal-close" onClick={()=>setShowContribution(false)}><X/></button><span className="eyebrow">APORTE DE LA COMUNIDAD</span><h2>Compartí un precio</h2><p>{activeProduct.name} · {activeProduct.brand}</p><label>Comercio<input required value={store} onChange={e=>setStore(e.target.value)} placeholder="Nombre del supermercado"/></label><label>Precio observado ($)<input required type="number" min="1" step="0.01" value={newPrice} onChange={e=>setNewPrice(e.target.value)} placeholder="Ej. 1450"/></label><p className="fine-print">En esta versión el aporte queda guardado solamente en este dispositivo y no está verificado.</p><button className="primary-btn full" type="submit">Guardar aporte</button></form></div>}
  </div>;
}