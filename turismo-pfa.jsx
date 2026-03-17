import { useState, useEffect } from "react";

const HOTELS = [
  {
    id: 1, name: "Patagonia Sur", location: "Bariloche, Río Negro", stars: 5,
    tag: "MONTAÑA", color: "#5b9bd5",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=900&q=80",
    description: "Rodeado de montañas y lagos cristalinos, ofrece una experiencia única en el corazón de la Patagonia argentina con vistas inalcanzables.",
    amenities: ["Spa", "Pileta climatizada", "Restaurante gourmet", "Ski center", "Wi-Fi", "Estacionamiento"],
    rooms: [
      { id: 101, type: "Estándar", capacity: 2, price: 18500, image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=700&q=80", description: "Cama doble, vista al jardín, baño privado" },
      { id: 102, type: "Superior", capacity: 2, price: 26000, image: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=700&q=80", description: "Cama king, vista al lago, jacuzzi" },
      { id: 103, type: "Suite Familiar", capacity: 4, price: 42000, image: "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=700&q=80", description: "2 dormitorios, sala de estar, vista panorámica" },
      { id: 104, type: "Suite Presidencial", capacity: 2, price: 68000, image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80", description: "Terraza privada, bañera de inmersión, mayordomo" },
    ],
  },
  {
    id: 2, name: "Resort Las Leñas", location: "Malargüe, Mendoza", stars: 4,
    tag: "SKI", color: "#8a9ab5",
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=900&q=80",
    description: "En plena Cordillera de los Andes, combina el ski de clase mundial con el lujo de sus instalaciones de montaña.",
    amenities: ["Pistas de ski", "Spa de montaña", "Restaurante", "Guardería", "Tienda de equipos", "Wi-Fi"],
    rooms: [
      { id: 201, type: "Cabaña Estándar", capacity: 2, price: 22000, image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700&q=80", description: "Cabaña de madera, vista a las pistas, chimenea" },
      { id: 202, type: "Cabaña Deluxe", capacity: 4, price: 38000, image: "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=700&q=80", description: "2 habitaciones, terraza, bañera de hidromasaje" },
      { id: 203, type: "Suite Andina", capacity: 2, price: 55000, image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=700&q=80", description: "Suite de lujo, chimenea doble, balcón privado" },
    ],
  },
  {
    id: 3, name: "Hotel Mar Azul", location: "Mar del Plata, Buenos Aires", stars: 4,
    tag: "PLAYA", color: "#3a6bbf",
    image: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=900&q=80",
    description: "A metros del mar, ofrece la mejor experiencia costera con vistas al océano Atlántico desde todas sus habitaciones.",
    amenities: ["Playa privada", "Pileta", "Restaurante de mariscos", "Beach club", "Spa", "Wi-Fi"],
    rooms: [
      { id: 301, type: "Vista Mar", capacity: 2, price: 15500, image: "https://images.unsplash.com/photo-1586611292717-f828b167408c?w=700&q=80", description: "Cama matrimonial, balcón con vista al mar" },
      { id: 302, type: "Suite Junior", capacity: 3, price: 24000, image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?w=700&q=80", description: "Sala de estar, terraza amplia, vista panorámica" },
      { id: 303, type: "Suite Premium", capacity: 4, price: 39000, image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=700&q=80", description: "2 ambientes, bañera frente al mar, servicio VIP" },
    ],
  },
  {
    id: 4, name: "Posada Iguazú", location: "Puerto Iguazú, Misiones", stars: 4,
    tag: "SELVA", color: "#5a7a4a",
    image: "https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?w=900&q=80",
    description: "A minutos de las Cataratas del Iguazú, inmersión total en la selva misionera con el máximo confort y naturaleza.",
    amenities: ["Traslado a cataratas", "Piscina natural", "Restaurante", "Avistaje de fauna", "Excursiones", "Wi-Fi"],
    rooms: [
      { id: 401, type: "Bungalow Selva", capacity: 2, price: 19000, image: "https://images.unsplash.com/photo-1533044309907-0fa3413da946?w=700&q=80", description: "Bungalow inmerso en la selva, hamacas" },
      { id: 402, type: "Suite Cataratas", capacity: 2, price: 31000, image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=700&q=80", description: "Vista a las cataratas, terraza privada, minibar" },
      { id: 403, type: "Villa Familiar", capacity: 6, price: 52000, image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=700&q=80", description: "Villa completa, 3 habitaciones, piscina privada" },
    ],
  },
];

const AFFILIATES = {
  "12345678": { name: "Roberto García", rank: "Suboficial Mayor", status: "activo" },
  "87654321": { name: "María López", rank: "Suboficial Principal", status: "activo" },
  "11223344": { name: "Carlos Rodríguez", rank: "Suboficial Auxiliar", status: "activo" },
  "44332211": { name: "Ana Martínez", rank: "Suboficial", status: "inactivo" },
};

const MOCK_RES = [
  { id: "RES-001", afiliado: "Roberto García", hotel: "Patagonia Sur", habitacion: "Suite Familiar", checkin: "2025-07-15", checkout: "2025-07-22", total: 294000, estado: "confirmada", coupon: "PFA-AB12C-7843" },
  { id: "RES-002", afiliado: "María López", hotel: "Resort Las Leñas", habitacion: "Suite Andina", checkin: "2025-08-01", checkout: "2025-08-07", total: 385000, estado: "pendiente", coupon: "PFA-XY98Z-2251" },
  { id: "RES-003", afiliado: "Carlos Rodríguez", hotel: "Hotel Mar Azul", habitacion: "Vista Mar", checkin: "2025-01-10", checkout: "2025-01-14", total: 62000, estado: "completada", coupon: "PFA-MN34O-9917" },
];

const fmt = (n) => new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS", maximumFractionDigits: 0 }).format(n);
const genCode = () => "PFA-" + Math.random().toString(36).substring(2, 7).toUpperCase() + "-" + Date.now().toString().slice(-4);

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --bg:#05080f;--bg2:#080c17;--s1:rgba(255,255,255,0.04);--s2:rgba(91,155,213,0.07);
  --b1:rgba(91,155,213,0.12);--b2:rgba(91,155,213,0.25);
  --txt:#e8edf8;--mut:rgba(200,215,240,0.52);--mut2:rgba(200,215,240,0.26);
  --gold:#7aaee8;--gold2:#a8ccf5;--acc:#3a6bbf;--grn:#5a7a4a;--red:#c94040;--amb:#5b9bd5;
  --pfa-blue:#3a6bbf;--pfa-sky:#5b9bd5;--pfa-silver:#8a9ab5;--pfa-laurel:#5a7a4a;
  --pfa-dark:#0d1e3a;--pfa-mid:#1a3460;
}
body{font-family:'Outfit',sans-serif;background:var(--bg);color:var(--txt);min-height:100vh;overflow-x:hidden}
::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(245,200,66,0.25);border-radius:2px}

/* NAV */
.nav{position:sticky;top:0;z-index:300;height:64px;padding:0 2rem;display:flex;align-items:center;justify-content:space-between;background:rgba(6,8,16,0.8);border-bottom:1px solid var(--b1);backdrop-filter:blur(24px) saturate(180%)}
.nb{display:flex;align-items:center;gap:10px;background:none;border:none;cursor:pointer;color:var(--txt)}
.nb-icon{width:36px;height:36px;border-radius:9px;background:linear-gradient(135deg,#1a3a7a,#0d2040);border:1px solid rgba(91,155,213,0.3);display:flex;align-items:center;justify-content:center;font-size:17px;box-shadow:0 0 16px rgba(58,107,191,0.15)}
.nb-text{text-align:left}
.nb-main{font-family:'Syne',sans-serif;font-size:12.5px;font-weight:700;line-height:1.3}
.nb-sub{font-size:9.5px;color:#7aaee8;letter-spacing:0.18em;font-weight:600;text-transform:uppercase}
.nl{display:flex;align-items:center;gap:4px}
.nlink{background:none;border:none;cursor:pointer;color:var(--mut);font-family:'Outfit',sans-serif;font-size:14px;font-weight:500;padding:7px 14px;border-radius:9px;transition:all 0.2s}
.nlink:hover,.nlink.on{color:var(--txt);background:var(--s2)}
.ncta{background:linear-gradient(135deg,#3a6bbf,#5b9bd5);color:#fff;border:none;cursor:pointer;font-family:'Outfit',sans-serif;font-size:13px;font-weight:700;padding:9px 18px;border-radius:9px;transition:all 0.22s;letter-spacing:0.03em;box-shadow:0 4px 18px rgba(58,107,191,0.32)}
.ncta:hover{background:linear-gradient(135deg,#4a7fd0,#6aaee6);transform:translateY(-1px);box-shadow:0 6px 26px rgba(58,107,191,0.48)}

/* HERO */
.hero{position:relative;min-height:92vh;display:grid;grid-template-columns:1fr 1fr;align-items:center;gap:3rem;max-width:1200px;margin:0 auto;padding:4rem 2.5rem;overflow:hidden}
.hero-orb-a{position:fixed;top:-200px;right:-150px;width:650px;height:650px;border-radius:50%;background:radial-gradient(circle,rgba(58,107,191,0.14) 0%,transparent 65%);pointer-events:none;z-index:0}
.hero-orb-b{position:fixed;bottom:-300px;left:-200px;width:750px;height:750px;border-radius:50%;background:radial-gradient(circle,rgba(91,155,213,0.09) 0%,transparent 65%);pointer-events:none;z-index:0}
.hero-grid-bg{position:fixed;inset:0;background-image:linear-gradient(rgba(91,155,213,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(91,155,213,0.04) 1px,transparent 1px);background-size:50px 50px;mask-image:radial-gradient(ellipse 80% 80% at 50% 40%,black 20%,transparent 100%);pointer-events:none;z-index:0}
.hero-left{position:relative;z-index:1}
.pill{display:inline-flex;align-items:center;gap:8px;background:rgba(91,155,213,0.1);border:1px solid rgba(91,155,213,0.25);color:var(--gold);font-size:10.5px;font-weight:700;letter-spacing:0.2em;padding:5px 14px;border-radius:100px;margin-bottom:1.75rem;text-transform:uppercase}
.pill-dot{width:6px;height:6px;border-radius:50%;background:var(--pfa-sky,#5b9bd5);animation:blink 2s ease-in-out infinite}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0.3}}
.h1{font-family:'Syne',sans-serif;font-size:clamp(2.8rem,5vw,4.8rem);font-weight:800;line-height:1.05;letter-spacing:-0.025em;margin-bottom:1.4rem}
.h1 em{font-style:normal;color:var(--gold)}
.h1 .ghost{-webkit-text-stroke:1.5px rgba(91,155,213,0.4);color:transparent}
.hdesc{font-size:15.5px;color:var(--mut);line-height:1.78;margin-bottom:2.25rem;max-width:440px}
.hbtns{display:flex;gap:0.875rem;flex-wrap:wrap}
.btn-p{background:linear-gradient(135deg,#3a6bbf,#5b9bd5);color:#fff;border:none;cursor:pointer;font-family:'Outfit',sans-serif;font-size:15px;font-weight:700;padding:13px 28px;border-radius:11px;transition:all 0.25s;box-shadow:0 6px 24px rgba(58,107,191,0.35)}
.btn-p:hover{background:linear-gradient(135deg,#4a7fd0,#6aaee6);transform:translateY(-2px);box-shadow:0 10px 34px rgba(58,107,191,0.5)}
.btn-g{background:var(--s1);border:1px solid var(--b2);color:var(--txt);cursor:pointer;font-family:'Outfit',sans-serif;font-size:14px;font-weight:600;padding:12px 24px;border-radius:11px;transition:all 0.2s}
.btn-g:hover{background:var(--s2);border-color:rgba(91,155,213,0.35)}
.hstats{display:flex;gap:2.5rem;margin-top:3rem;padding-top:2rem;border-top:1px solid var(--b1)}
.hsv{font-family:'Syne',sans-serif;font-size:2.1rem;font-weight:800;color:#7aaee8;line-height:1}
.hsl{font-size:10px;color:var(--mut2);letter-spacing:0.12em;text-transform:uppercase;margin-top:4px}
.hero-right{position:relative;z-index:1;display:flex;flex-direction:column;gap:14px}
.hmc{position:relative;border-radius:20px;overflow:hidden;height:255px;border:1px solid rgba(91,155,213,0.18);box-shadow:0 20px 60px rgba(0,0,0,0.55),0 0 40px rgba(58,107,191,0.08);animation:flt 7s ease-in-out infinite;cursor:pointer}
@keyframes flt{0%,100%{transform:translateY(0) rotate(0)}50%{transform:translateY(-10px) rotate(0.3deg)}}
.hmc img{width:100%;height:100%;object-fit:cover}
.hmc-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,8,15,0.9) 0%,transparent 55%);display:flex;flex-direction:column;justify-content:flex-end;padding:1.5rem}
.hmcrow{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.hsc{position:relative;border-radius:14px;overflow:hidden;height:125px;border:1px solid rgba(91,155,213,0.15);cursor:pointer;transition:all 0.3s}
.hsc:hover{border-color:rgba(91,155,213,0.35);transform:scale(1.025)}
.hsc img{width:100%;height:100%;object-fit:cover}
.hsc-ov{position:absolute;inset:0;background:linear-gradient(to top,rgba(5,8,15,0.85) 0%,transparent 50%);display:flex;flex-direction:column;justify-content:flex-end;padding:10px 12px}
.hsc-n{font-family:'Syne',sans-serif;font-size:12.5px;font-weight:700}
.hsc-l{font-size:9.5px;color:var(--mut2);margin-top:1px}

/* SECTION */
.sec{padding:5.5rem 0}
.wrap{max-width:1200px;margin:0 auto;padding:0 2.5rem}
.eye{font-size:10.5px;font-weight:700;letter-spacing:0.22em;text-transform:uppercase;color:#7aaee8;margin-bottom:0.875rem}
.stitle{font-family:'Syne',sans-serif;font-size:clamp(1.9rem,3.5vw,2.8rem);font-weight:800;letter-spacing:-0.022em;line-height:1.1}
.ssub{color:var(--mut);font-size:14.5px;margin-top:0.6rem;line-height:1.7}

/* HOTEL CARDS */
.hgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(275px,1fr));gap:1.5rem;margin-top:2.75rem}
.hc{border-radius:18px;overflow:hidden;background:var(--s1);border:1px solid var(--b1);transition:all 0.3s;cursor:pointer;position:relative}
.hc::after{content:'';position:absolute;inset:0;border-radius:18px;background:linear-gradient(135deg,rgba(255,255,255,0.03),transparent 60%);opacity:0;transition:opacity 0.3s;pointer-events:none}
.hc:hover{transform:translateY(-7px);border-color:var(--b2);box-shadow:0 24px 60px rgba(0,0,0,0.5)}
.hc:hover::after{opacity:1}
.hc:hover .hcimg{transform:scale(1.06)}
.hcimgw{height:195px;overflow:hidden;position:relative}
.hcimg{width:100%;height:100%;object-fit:cover;transition:transform 0.45s}
.htag{position:absolute;top:11px;left:11px;z-index:2;padding:3px 11px;border-radius:100px;font-size:9.5px;font-weight:800;letter-spacing:0.15em;backdrop-filter:blur(14px);background:rgba(6,8,16,0.55);border:1px solid rgba(255,255,255,0.12)}
.hcbody{padding:1.35rem}
.hcloc{font-size:10.5px;color:var(--mut2);letter-spacing:0.06em;text-transform:uppercase;margin-bottom:5px;display:flex;align-items:center;gap:6px}
.hcname{font-family:'Syne',sans-serif;font-size:1.3rem;font-weight:800;margin-bottom:6px;letter-spacing:-0.01em}
.hcdesc{font-size:12.5px;color:var(--mut);line-height:1.58;margin-bottom:1.1rem}
.hcfoot{display:flex;align-items:center;justify-content:space-between}
.hcp-lbl{font-size:9.5px;color:var(--mut2);text-transform:uppercase;letter-spacing:0.1em}
.hcp-val{font-family:'Syne',sans-serif;font-size:1.25rem;font-weight:800}
.hcp-sub{font-size:10.5px;color:var(--mut);font-weight:400;font-family:'Outfit',sans-serif}
.bsm{background:var(--s2);border:1px solid var(--b2);color:var(--txt);cursor:pointer;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;padding:8px 16px;border-radius:9px;transition:all 0.2s}
.bsm:hover{background:linear-gradient(135deg,#3a6bbf,#5b9bd5);color:#fff;border-color:transparent}

/* HOW */
.how{background:var(--bg2);border-top:1px solid var(--b1);border-bottom:1px solid var(--b1);padding:4.5rem 0}
.howg{display:grid;grid-template-columns:repeat(3,1fr);gap:3rem;margin-top:3rem}
.hwn{font-family:'Syne',sans-serif;font-size:3.5rem;font-weight:800;color:rgba(245,200,66,0.1);line-height:1;letter-spacing:-0.04em;margin-bottom:0.6rem}
.hwi{font-size:1.9rem;margin-bottom:0.6rem}
.hwt{font-family:'Syne',sans-serif;font-size:0.95rem;font-weight:700;margin-bottom:0.5rem}
.hwd{font-size:13px;color:var(--mut);line-height:1.65}

/* DETAIL */
.dhero{position:relative;height:52vh;border-radius:22px;overflow:hidden;margin-bottom:2.25rem;border:1px solid var(--b1)}
.dimg{width:100%;height:100%;object-fit:cover}
.dov{position:absolute;inset:0;background:linear-gradient(to top,rgba(6,8,16,0.92) 0%,rgba(6,8,16,0.15) 55%,transparent 100%);display:flex;flex-direction:column;justify-content:flex-end;padding:2.25rem}
.dtag{font-size:10px;font-weight:800;letter-spacing:0.2em;margin-bottom:0.6rem}
.dname{font-family:'Syne',sans-serif;font-size:clamp(2rem,4vw,3.2rem);font-weight:800;letter-spacing:-0.02em;margin-bottom:4px}
.dloc{font-size:13.5px;color:var(--mut)}
.amwrap{display:flex;flex-wrap:wrap;gap:7px;margin:1.5rem 0}
.am{background:var(--s2);border:1px solid var(--b1);color:var(--mut);font-size:12px;font-weight:600;padding:5px 13px;border-radius:100px;display:flex;align-items:center;gap:5px}
.amdot{width:5px;height:5px;border-radius:50%;background:var(--gold);flex-shrink:0}
.rgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:1.35rem;margin-top:1.5rem}
.rc{border-radius:16px;overflow:hidden;background:var(--s1);border:1px solid var(--b1);transition:all 0.3s;cursor:pointer}
.rc:hover{border-color:rgba(245,200,66,0.28);transform:translateY(-4px);box-shadow:0 16px 40px rgba(0,0,0,0.45)}
.rc:hover .rcimg{transform:scale(1.06)}
.rcimgw{height:165px;overflow:hidden}
.rcimg{width:100%;height:100%;object-fit:cover;transition:transform 0.4s}
.rcb{padding:1.15rem}
.rctype{font-family:'Syne',sans-serif;font-size:1rem;font-weight:800;margin-bottom:3px}
.rccap{font-size:10.5px;color:var(--mut2);margin-bottom:7px}
.rcdesc{font-size:11.5px;color:var(--mut);line-height:1.55;margin-bottom:0.9rem}
.rcprice{font-family:'Syne',sans-serif;font-size:1.2rem;font-weight:800}
.rcsub{font-size:10.5px;color:var(--mut);font-weight:400;font-family:'Outfit',sans-serif}
.bbook{width:100%;margin-top:9px;background:linear-gradient(135deg,#3a6bbf,#5b9bd5);color:#fff;border:none;cursor:pointer;font-family:'Outfit',sans-serif;font-size:13.5px;font-weight:700;padding:11px;border-radius:11px;transition:all 0.22s;box-shadow:0 4px 14px rgba(58,107,191,0.25)}
.bbook:hover{background:linear-gradient(135deg,#4a7fd0,#6aaee6);box-shadow:0 6px 22px rgba(58,107,191,0.42)}
.back{display:inline-flex;align-items:center;gap:7px;background:var(--s1);border:1px solid var(--b1);color:var(--mut);cursor:pointer;padding:8px 16px;border-radius:9px;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;transition:all 0.2s;margin-bottom:2rem}
.back:hover{color:var(--txt);border-color:var(--b2)}

/* MODAL */
.mbg{position:fixed;inset:0;background:rgba(0,0,0,0.72);backdrop-filter:blur(14px);z-index:600;display:flex;align-items:center;justify-content:center;padding:1rem}
.modal{background:#090c18;border:1px solid var(--b1);border-radius:22px;width:100%;max-width:490px;box-shadow:0 40px 100px rgba(0,0,0,0.65),0 0 0 1px rgba(255,255,255,0.04);overflow:hidden;max-height:90vh;overflow-y:auto;animation:mIn 0.28s cubic-bezier(0.34,1.56,0.64,1)}
@keyframes mIn{from{opacity:0;transform:scale(0.9) translateY(22px)}to{opacity:1;transform:scale(1) translateY(0)}}
.mh{padding:1.75rem 1.75rem 1.4rem;border-bottom:1px solid var(--b1);position:relative}
.mh-row{display:flex;align-items:flex-start;justify-content:space-between}
.mstep{font-size:10px;font-weight:700;letter-spacing:0.2em;color:var(--gold);text-transform:uppercase;margin-bottom:5px}
.mtitle{font-family:'Syne',sans-serif;font-size:1.35rem;font-weight:800;letter-spacing:-0.01em}
.msub{font-size:12.5px;color:var(--mut);margin-top:3px}
.mclose{background:var(--s2);border:1px solid var(--b1);color:var(--mut);width:32px;height:32px;border-radius:8px;cursor:pointer;font-size:15px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;flex-shrink:0}
.mclose:hover{color:var(--txt);border-color:var(--b2)}
.mprog{display:flex;gap:5px;margin-top:1.15rem}
.mbar{height:2.5px;flex:1;border-radius:2px;transition:background 0.4s}
.mbody{padding:1.75rem}
.fg{margin-bottom:1.15rem}
.fl{display:block;font-size:11px;font-weight:700;letter-spacing:0.1em;color:var(--mut2);text-transform:uppercase;margin-bottom:7px}
.fi{width:100%;padding:12px 15px;background:rgba(255,255,255,0.04);border:1px solid var(--b1);border-radius:11px;font-family:'Outfit',sans-serif;font-size:14.5px;color:var(--txt);transition:all 0.2s;outline:none;-webkit-appearance:none}
.fi:focus{border-color:rgba(245,200,66,0.45);background:rgba(245,200,66,0.04);box-shadow:0 0 0 3px rgba(245,200,66,0.07)}
.fi::placeholder{color:var(--mut2)}
.fi option{background:#090c18}
.fr{display:grid;grid-template-columns:1fr 1fr;gap:0.875rem}
.sumbox{background:rgba(58,107,191,0.07);border:1px solid rgba(91,155,213,0.2);border-radius:12px;padding:0.9rem 1.15rem;margin-bottom:1.15rem;display:flex;justify-content:space-between;align-items:center}
.suml{font-size:12px;color:var(--mut)}
.sumv{font-family:'Syne',sans-serif;font-size:1.25rem;font-weight:800;color:#7aaee8}
.bfull{width:100%;background:linear-gradient(135deg,#3a6bbf,#5b9bd5);color:#fff;border:none;cursor:pointer;font-family:'Outfit',sans-serif;font-size:14.5px;font-weight:700;padding:14px;border-radius:12px;transition:all 0.25s;box-shadow:0 5px 22px rgba(58,107,191,0.28)}
.bfull:hover{background:linear-gradient(135deg,#4a7fd0,#6aaee6);transform:translateY(-1px);box-shadow:0 8px 28px rgba(58,107,191,0.44)}
.bfull:disabled{opacity:0.3;cursor:not-allowed;transform:none}
.bout{width:100%;background:none;border:1px solid var(--b1);color:var(--mut);cursor:pointer;padding:12px;border-radius:11px;font-family:'Outfit',sans-serif;font-size:13.5px;font-weight:600;transition:all 0.2s;margin-top:9px}
.bout:hover{border-color:var(--b2);color:var(--txt)}
.affbox{background:linear-gradient(135deg,rgba(58,107,191,0.09),rgba(58,107,191,0.04));border:1px solid rgba(91,155,213,0.22);border-radius:15px;padding:1.4rem;margin-bottom:1.15rem}
.afft{font-family:'Syne',sans-serif;font-size:1rem;font-weight:800;margin-bottom:5px}
.affd{font-size:12.5px;color:var(--mut);line-height:1.6;margin-bottom:1.15rem}
.affok{display:flex;align-items:center;gap:8px;background:rgba(90,122,74,0.1);border:1px solid rgba(90,122,74,0.25);border-radius:9px;padding:9px 13px;font-size:13px;font-weight:600;color:#7aaa5a}
.afferr{font-size:12px;color:#c94040;margin-top:7px;font-weight:600}
.resinfo{background:var(--s1);border:1px solid var(--b1);border-radius:12px;padding:1.15rem;margin-bottom:1.15rem;font-size:13px;color:var(--mut);line-height:1.9}
.resinfo strong{color:var(--txt);font-weight:700}

/* COUPON */
.coupon{background:linear-gradient(140deg,#04060f 0%,#0b1a35 100%);border-radius:18px;padding:2.25rem;text-align:center;position:relative;overflow:hidden}
.cg1{position:absolute;top:-70px;right:-70px;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(91,155,213,0.14),transparent 70%)}
.cg2{position:absolute;bottom:-70px;left:-70px;width:180px;height:180px;border-radius:50%;background:radial-gradient(circle,rgba(58,107,191,0.1),transparent 70%)}
.cbrand{font-size:10px;font-weight:700;letter-spacing:0.22em;color:#7aaee8;opacity:0.7;margin-bottom:0.9rem;text-transform:uppercase}
.cico{font-size:2.4rem;margin-bottom:0.6rem}
.ctitle{font-family:'Syne',sans-serif;font-size:1.45rem;font-weight:800;margin-bottom:3px}
.csub{font-size:12.5px;color:var(--mut);margin-bottom:1.4rem}
.ccode{background:rgba(91,155,213,0.09);border:2px dashed rgba(91,155,213,0.35);color:#7aaee8;font-size:1.7rem;font-weight:900;letter-spacing:0.12em;padding:0.9rem 1.75rem;border-radius:13px;margin-bottom:1.4rem;display:inline-block;font-family:'Syne',sans-serif}
.cdiv{border:none;border-top:1px dashed rgba(255,255,255,0.07);margin:1.15rem 0}
.cinfo{font-size:13px;color:var(--mut);line-height:2}
.cinfo strong{color:var(--txt)}
.ctotal{background:linear-gradient(135deg,#3a6bbf,#5b9bd5);color:#fff;padding:0.9rem 2.25rem;border-radius:11px;font-family:'Syne',sans-serif;font-size:1.55rem;font-weight:800;display:inline-block;margin:1.15rem 0;letter-spacing:-0.01em}
.cprint{display:inline-flex;align-items:center;gap:7px;background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:var(--mut);cursor:pointer;padding:10px 22px;border-radius:9px;font-family:'Outfit',sans-serif;font-size:13px;font-weight:600;transition:all 0.2s;margin-top:1.15rem}
.cprint:hover{background:rgba(255,255,255,0.11);color:var(--txt)}

/* LOGIN */
.lwrap{min-height:100vh;display:flex;align-items:center;justify-content:center;padding:2rem;position:relative;overflow:hidden}
.lorb{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(91,140,247,0.07),transparent 65%);pointer-events:none}
.lcard{background:#090c18;border:1px solid var(--b1);border-radius:22px;padding:2.75rem;width:100%;max-width:400px;box-shadow:0 40px 100px rgba(0,0,0,0.6);position:relative;z-index:1}
.llogo{text-align:center;margin-bottom:2.25rem}
.lshield{width:68px;height:68px;border-radius:16px;background:linear-gradient(135deg,#1a3a7a,#0d2040);border:1px solid rgba(91,155,213,0.28);display:flex;align-items:center;justify-content:center;font-size:30px;margin:0 auto 1rem;box-shadow:0 0 36px rgba(58,107,191,0.15)}
.lbadge{display:inline-block;background:rgba(244,63,94,0.09);border:1px solid rgba(244,63,94,0.22);color:#f43f5e;font-size:9.5px;font-weight:800;letter-spacing:0.2em;padding:3px 13px;border-radius:100px;text-transform:uppercase}
.ltitle{font-family:'Syne',sans-serif;font-size:1.75rem;font-weight:800;text-align:center;margin:0.9rem 0 0.4rem;letter-spacing:-0.02em}
.lsub{color:var(--mut);font-size:13px;text-align:center;margin-bottom:1.9rem;line-height:1.6}
.lerr{color:var(--red);font-size:12.5px;margin-bottom:0.9rem;font-weight:600}
.lhint{text-align:center;margin-top:1.4rem;font-size:11.5px;color:var(--mut2);line-height:1.7}
.lhint strong{color:var(--mut);font-weight:700}

/* ADMIN */
.alayout{display:flex;min-height:calc(100vh - 64px)}
.aside{width:232px;flex-shrink:0;background:var(--bg2);border-right:1px solid var(--b1);padding:1.35rem 0.9rem;position:sticky;top:64px;height:calc(100vh - 64px);overflow-y:auto}
.aside-logo{padding:0.4rem 0.75rem 1.3rem;border-bottom:1px solid var(--b1);margin-bottom:1rem;display:flex;align-items:center;gap:9px}
.aside-logo-icon{width:30px;height:30px;border-radius:7px;background:rgba(245,200,66,0.09);border:1px solid rgba(245,200,66,0.18);display:flex;align-items:center;justify-content:center;font-size:13px}
.aside-logo-txt{font-size:10px;font-weight:700;letter-spacing:0.15em;color:var(--mut2);text-transform:uppercase}
.sglbl{font-size:9.5px;font-weight:700;letter-spacing:0.18em;color:var(--mut2);text-transform:uppercase;padding:0 0.75rem;margin:1.15rem 0 0.4rem}
.si{display:flex;align-items:center;gap:9px;padding:9px 11px;border-radius:9px;cursor:pointer;color:var(--mut);font-size:13.5px;font-weight:600;transition:all 0.18s;margin-bottom:1px}
.si:hover{background:var(--s2);color:var(--txt)}
.si.on{background:rgba(245,200,66,0.07);color:var(--gold)}
.sico{width:16px;text-align:center;font-size:14px;opacity:0.7}
.amain{flex:1;padding:2.25rem;background:var(--bg)}
.aptitle{font-family:'Syne',sans-serif;font-size:1.7rem;font-weight:800;letter-spacing:-0.02em;margin-bottom:3px}
.apsub{font-size:13px;color:var(--mut);margin-bottom:1.75rem}
.sgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:1rem;margin-bottom:1.75rem}
.sc{background:var(--s1);border:1px solid var(--b1);border-radius:14px;padding:1.35rem;position:relative;overflow:hidden}
.sc::before{content:'';position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,var(--gold),transparent)}
.slbl{font-size:10.5px;font-weight:700;letter-spacing:0.1em;color:var(--mut2);text-transform:uppercase;margin-bottom:0.6rem}
.sval{font-family:'Syne',sans-serif;font-size:1.9rem;font-weight:800;letter-spacing:-0.02em;line-height:1}
.ssub{font-size:10.5px;color:var(--mut2);margin-top:3px}
.ac{background:var(--s1);border:1px solid var(--b1);border-radius:14px;padding:1.35rem;margin-bottom:1.35rem}
.act{font-family:'Syne',sans-serif;font-size:1.05rem;font-weight:800;margin-bottom:1.1rem;letter-spacing:-0.01em}
.tw{overflow-x:auto}
table{width:100%;border-collapse:collapse;font-size:13px}
th{background:rgba(255,255,255,0.025);border-bottom:1px solid var(--b1);color:var(--mut2);padding:9px 13px;text-align:left;font-size:9.5px;letter-spacing:0.13em;text-transform:uppercase;font-weight:700;white-space:nowrap}
td{padding:11px 13px;border-bottom:1px solid rgba(255,255,255,0.04);color:var(--txt)}
tr:hover td{background:rgba(255,255,255,0.015)}
tr:last-child td{border-bottom:none}
.badge{display:inline-block;padding:2px 9px;border-radius:100px;font-size:10px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase}
.bg{background:rgba(34,197,94,0.09);color:#22c55e;border:1px solid rgba(34,197,94,0.18)}
.by{background:rgba(245,158,11,0.09);color:#f59e0b;border:1px solid rgba(245,158,11,0.18)}
.bb{background:rgba(91,140,247,0.09);color:#5b8cf7;border:1px solid rgba(91,140,247,0.18)}
.br{background:rgba(244,63,94,0.09);color:#f43f5e;border:1px solid rgba(244,63,94,0.18)}
.sinput{background:var(--s1);border:1px solid var(--b1);color:var(--txt);font-family:'Outfit',sans-serif;font-size:13.5px;padding:9px 15px;border-radius:9px;outline:none;width:265px;transition:all 0.2s}
.sinput:focus{border-color:var(--b2);background:var(--s2)}
.sinput::placeholder{color:var(--mut2)}

@media(max-width:860px){
  .hero{grid-template-columns:1fr;padding:3rem 1.5rem;min-height:auto}
  .hero-right{display:none}
  .howg{grid-template-columns:1fr}
  .aside{display:none}
  .fr{grid-template-columns:1fr}
  .wrap{padding:0 1.5rem}
}
`;

export default function App() {
  const [page, setPage] = useState("home");
  const [selH, setSelH] = useState(null);
  const [booking, setBooking] = useState(null);
  const [res, setRes] = useState(MOCK_RES);
  const [adminOn, setAdminOn] = useState(false);
  const [atab, setAtab] = useState("dash");

  const goH = (h) => { setSelH(h); setPage("detail"); window.scrollTo(0, 0); };

  return (
    <>
      <style>{CSS}</style>
      <Nav page={page} setPage={setPage} adminOn={adminOn} setAdminOn={setAdminOn} />
      {page === "home" && <Home setPage={setPage} goH={goH} />}
      {page === "hotels" && <Hotels goH={goH} />}
      {page === "detail" && selH && <Detail hotel={selH} setPage={setPage} setBooking={setBooking} />}
      {page === "login" && <Login setAdminOn={setAdminOn} setPage={setPage} />}
      {page === "admin" && adminOn && <Admin tab={atab} setTab={setAtab} res={res} setPage={setPage} setAdminOn={setAdminOn} />}
      {booking && <Booking data={booking} onClose={() => setBooking(null)} onAdd={r => setRes(p => [...p, r])} />}
    </>
  );
}

function Nav({ page, setPage, adminOn, setAdminOn }) {
  return (
    <nav className="nav">
      <button className="nb" onClick={() => setPage("home")}>
        <div className="nb-icon">🛡️</div>
        <div className="nb-text">
          <div className="nb-main">Círculo de Suboficiales PFA</div>
          <div className="nb-sub">Turismo Oficial</div>
        </div>
      </button>
      <div className="nl">
        <button className={`nlink ${page === "home" ? "on" : ""}`} onClick={() => setPage("home")}>Inicio</button>
        <button className={`nlink ${["hotels","detail"].includes(page) ? "on" : ""}`} onClick={() => setPage("hotels")}>Destinos</button>
        {adminOn
          ? <><button className={`nlink ${page === "admin" ? "on" : ""}`} onClick={() => setPage("admin")}>Admin</button>
              <button className="ncta" onClick={() => { setAdminOn(false); setPage("home"); }}>Salir</button></>
          : <button className="ncta" onClick={() => setPage("login")}>Acceso Agentes</button>
        }
      </div>
    </nav>
  );
}

function Home({ setPage, goH }) {
  return (
    <>
      <div className="hero-orb-a" /><div className="hero-orb-b" /><div className="hero-grid-bg" />
      <div className="hero">
        <div className="hero-left">
          <div className="pill"><span className="pill-dot" />Beneficios exclusivos para afiliados</div>
          <h1 className="h1">Tu próximo<br /><em>destino</em> te<br /><span className="ghost">espera</span></h1>
          <p className="hdesc">Turismo premium con precios preferenciales para suboficiales y sus familias del Círculo de la Policía Federal Argentina.</p>
          <div className="hbtns">
            <button className="btn-p" onClick={() => setPage("hotels")}>Explorar destinos →</button>
            <button className="btn-g" onClick={() => setPage("hotels")}>Ver precios</button>
          </div>
          <div className="hstats">
            {[["4","Destinos"],["12+","Habitaciones"],["100%","PFA Exclusivo"]].map(([v,l]) => (
              <div key={l}><div className="hsv">{v}</div><div className="hsl">{l}</div></div>
            ))}
          </div>
        </div>
        <div className="hero-right">
          <div className="hmc" onClick={() => goH(HOTELS[0])}>
            <img src={HOTELS[0].image} alt={HOTELS[0].name} />
            <div className="hmc-ov">
              <div style={{fontSize:"9.5px",color:"var(--gold)",letterSpacing:"0.18em",fontWeight:700,marginBottom:3}}>⭐ DESTACADO</div>
              <div style={{fontFamily:"'Syne',sans-serif",fontSize:"1.1rem",fontWeight:800}}>{HOTELS[0].name}</div>
              <div style={{fontSize:"12px",color:"var(--mut)",marginTop:2}}>📍 {HOTELS[0].location}</div>
            </div>
          </div>
          <div className="hmcrow">
            {HOTELS.slice(1,3).map(h => (
              <div key={h.id} className="hsc" onClick={() => goH(h)}>
                <img src={h.image} alt={h.name} />
                <div className="hsc-ov"><div className="hsc-n">{h.name}</div><div className="hsc-l">📍 {h.location}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sec">
        <div className="wrap">
          <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",marginBottom:"2.75rem",flexWrap:"wrap",gap:"1rem"}}>
            <div><div className="eye">✦ Destinos Disponibles</div><h2 className="stitle">Nuestros Hoteles</h2><p className="ssub">Seleccionados para ofrecerte lo mejor de Argentina</p></div>
            <button className="btn-g" onClick={() => setPage("hotels")}>Ver todos →</button>
          </div>
          <div className="hgrid">{HOTELS.map(h => <HCard key={h.id} h={h} onClick={() => goH(h)} />)}</div>
        </div>
      </div>

      <div className="how">
        <div className="wrap">
          <div style={{textAlign:"center"}}><div className="eye" style={{textAlign:"center"}}>✦ Proceso</div><h2 className="stitle" style={{textAlign:"center"}}>Reservar es simple</h2></div>
          <div className="howg">
            {[["01","🏨","Elegí tu destino","Navegá nuestro catálogo de hoteles y seleccioná la habitación ideal para vos y tu familia."],
              ["02","🪪","Verificá tu afiliación","Ingresá tu número de afiliado o DNI para confirmar tu pertenencia al Círculo de Suboficiales PFA."],
              ["03","🎫","Recibí tu cupón","Generamos tu cupón de pago al instante. Presentalo en administración para abonar y confirmar."]
            ].map(([n,i,t,d]) => (
              <div key={n}><div className="hwn">{n}</div><div className="hwi">{i}</div><div className="hwt">{t}</div><div className="hwd">{d}</div></div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

function Hotels({ goH }) {
  return (
    <div className="sec">
      <div className="wrap">
        <div className="eye">✦ Todos los Destinos</div>
        <h2 className="stitle">Hoteles Disponibles</h2>
        <p className="ssub">Precios exclusivos para afiliados del Círculo de Suboficiales PFA</p>
        <div className="hgrid">{HOTELS.map(h => <HCard key={h.id} h={h} onClick={() => goH(h)} />)}</div>
      </div>
    </div>
  );
}

function HCard({ h, onClick }) {
  const min = Math.min(...h.rooms.map(r => r.price));
  return (
    <div className="hc" onClick={onClick}>
      <div className="hcimgw">
        <img src={h.image} alt={h.name} className="hcimg" />
        <div className="htag" style={{color:h.color}}>{h.tag}</div>
      </div>
      <div className="hcbody">
        <div className="hcloc"><span style={{width:5,height:5,borderRadius:"50%",background:h.color,display:"inline-block",flexShrink:0}}/>{h.location}</div>
        <div className="hcname">{h.name}</div>
        <div className="hcdesc">{h.description.slice(0,80)}…</div>
        <div className="hcfoot">
          <div><div className="hcp-lbl">desde</div><div className="hcp-val">{fmt(min)} <span className="hcp-sub">/ noche</span></div></div>
          <button className="bsm" onClick={e=>{e.stopPropagation();onClick()}}>Ver →</button>
        </div>
      </div>
    </div>
  );
}

function Detail({ hotel, setPage, setBooking }) {
  return (
    <div className="sec">
      <div className="wrap">
        <button className="back" onClick={() => setPage("hotels")}>← Volver</button>
        <div className="dhero">
          <img src={hotel.image} alt={hotel.name} className="dimg" />
          <div className="dov">
            <div className="dtag" style={{color:hotel.color}}>● {hotel.tag} · {"★".repeat(hotel.stars)}</div>
            <div className="dname">{hotel.name}</div>
            <div className="dloc">📍 {hotel.location}</div>
          </div>
        </div>
        <p style={{fontSize:"14.5px",color:"var(--mut)",lineHeight:1.8,marginBottom:"0.875rem"}}>{hotel.description}</p>
        <div className="amwrap">{hotel.amenities.map(a => <span key={a} className="am"><span className="amdot"/>{a}</span>)}</div>
        <div style={{marginTop:"2.25rem"}}><div className="eye">✦ Habitaciones</div><h3 className="stitle" style={{fontSize:"1.55rem"}}>Seleccioná tu habitación</h3></div>
        <div className="rgrid">
          {hotel.rooms.map(r => (
            <div key={r.id} className="rc">
              <div className="rcimgw"><img src={r.image} alt={r.type} className="rcimg"/></div>
              <div className="rcb">
                <div className="rctype">{r.type}</div>
                <div className="rccap">👤 {r.capacity} persona{r.capacity>1?"s":""}</div>
                <div className="rcdesc">{r.description}</div>
                <div className="rcprice">{fmt(r.price)} <span className="rcsub">/ noche</span></div>
                <button className="bbook" onClick={() => setBooking({hotel,room:r})}>Reservar ahora</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Booking({ data, onClose, onAdd }) {
  const { hotel, room } = data;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({nombre:"",apellido:"",email:"",telefono:"",checkin:"",checkout:"",adultos:"2",menores:"0"});
  const [affIn, setAffIn] = useState("");
  const [affD, setAffD] = useState(null);
  const [affErr, setAffErr] = useState("");
  const [coupon, setCoupon] = useState(null);

  const nights = (form.checkin && form.checkout) ? Math.max(1, Math.ceil((new Date(form.checkout)-new Date(form.checkin))/86400000)) : 1;
  const total = room.price * nights;
  const hf = e => { const {name,value} = e.target; setForm(f=>({...f,[name]:value})); };

  const s1 = () => {
    if (!form.nombre||!form.apellido||!form.email||!form.checkin||!form.checkout) return alert("Completá todos los campos requeridos.");
    setStep(2);
  };
  const vAff = () => {
    setAffErr("");
    const d = AFFILIATES[affIn.trim()];
    if (!d) return setAffErr("No se encontró afiliado con ese número.");
    if (d.status==="inactivo") return setAffErr("Afiliado inactivo. Consultá en administración.");
    setAffD(d);
  };
  const genC = () => {
    const code = genCode();
    const r = {id:"RES-"+Math.floor(Math.random()*9000+1000),afiliado:affD.name,hotel:hotel.name,habitacion:room.type,checkin:form.checkin,checkout:form.checkout,total,estado:"pendiente",coupon:code};
    onAdd(r); setCoupon({...r,form,affD,nights}); setStep(3);
  };

  const barC = ["var(--acc)","var(--gold)","var(--grn)"];
  const stepL = ["Tus datos","Verificación","Cupón listo"];

  return (
    <div className="mbg" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="mh">
          <div className="mh-row">
            <div>
              <div className="mstep">Paso {step} de 3 · {stepL[step-1]}</div>
              <div className="mtitle">{step===1?"Reservar":step===2?"Verificar afiliación":"¡Reserva confirmada!"}</div>
              <div className="msub">{step===1?`${hotel.name} · ${room.type}`:step===2?"Ingresá tu N° de afiliado o DNI":"Tu cupón fue generado con éxito"}</div>
            </div>
            <button className="mclose" onClick={onClose}>✕</button>
          </div>
          <div className="mprog">{[1,2,3].map(s=><div key={s} className="mbar" style={{background:s<=step?barC[s-1]:"var(--b1)"}}/>)}</div>
        </div>
        <div className="mbody">
          {step===1&&<>
            {form.checkin&&form.checkout&&<div className="sumbox"><span className="suml">{nights} noche{nights>1?"s":""} · {room.type}</span><span className="sumv">{fmt(total)}</span></div>}
            <div className="fr">
              <div className="fg"><label className="fl">Nombre *</label><input className="fi" name="nombre" value={form.nombre} onChange={hf} placeholder="Nombre"/></div>
              <div className="fg"><label className="fl">Apellido *</label><input className="fi" name="apellido" value={form.apellido} onChange={hf} placeholder="Apellido"/></div>
            </div>
            <div className="fg"><label className="fl">Email *</label><input className="fi" type="email" name="email" value={form.email} onChange={hf} placeholder="correo@email.com"/></div>
            <div className="fg"><label className="fl">Teléfono</label><input className="fi" name="telefono" value={form.telefono} onChange={hf} placeholder="+54 11 ..."/></div>
            <div className="fr">
              <div className="fg"><label className="fl">Check-in *</label><input className="fi" type="date" name="checkin" value={form.checkin} onChange={hf}/></div>
              <div className="fg"><label className="fl">Check-out *</label><input className="fi" type="date" name="checkout" value={form.checkout} onChange={hf}/></div>
            </div>
            <div className="fr">
              <div className="fg"><label className="fl">Adultos</label><input className="fi" type="number" name="adultos" value={form.adultos} onChange={hf} min="1" max="6"/></div>
              <div className="fg"><label className="fl">Menores</label><input className="fi" type="number" name="menores" value={form.menores} onChange={hf} min="0" max="6"/></div>
            </div>
            <button className="bfull" onClick={s1}>Continuar →</button>
            <button className="bout" onClick={onClose}>Cancelar</button>
          </>}

          {step===2&&<>
            <div className="affbox">
              <div className="afft">🪪 Verificación obligatoria</div>
              <div className="affd">Necesitamos confirmar tu afiliación al Círculo de Suboficiales PFA para generar el cupón de pago.</div>
              {affD
                ? <div className="affok">✅ {affD.name} · {affD.rank}</div>
                : <>
                    <input className="fi" placeholder="N° de afiliado o DNI" value={affIn} onChange={e=>setAffIn(e.target.value)} onKeyDown={e=>e.key==="Enter"&&vAff()}/>
                    {affErr&&<div className="afferr">⚠ {affErr}</div>}
                    <button className="bfull" style={{marginTop:"0.9rem"}} onClick={vAff}>Verificar identidad</button>
                  </>
              }
            </div>
            <div className="resinfo">
              <strong>{hotel.name}</strong> · {room.type}<br/>
              📅 {form.checkin} → {form.checkout} · {nights} noches<br/>
              👤 {form.nombre} {form.apellido} · {form.adultos} adultos, {form.menores} menores<br/>
              💰 Total: <strong>{fmt(total)}</strong>
            </div>
            <button className="bfull" onClick={genC} disabled={!affD}>🎫 Generar cupón de pago</button>
            <button className="bout" onClick={()=>setStep(1)}>← Volver</button>
          </>}

          {step===3&&coupon&&(
            <div className="coupon">
              <div className="cg1"/><div className="cg2"/>
              <div className="cbrand">🛡️ Círculo de Suboficiales PFA</div>
              <div className="cico">🎫</div>
              <div className="ctitle">Cupón de Pago</div>
              <div className="csub">Presentalo en administración para abonar</div>
              <div className="ccode">{coupon.coupon}</div>
              <div className="cinfo"><strong>Titular:</strong> {coupon.affD.name}<br/><strong>Rango:</strong> {coupon.affD.rank}</div>
              <hr className="cdiv"/>
              <div className="cinfo">
                <strong>Hotel:</strong> {coupon.hotel}<br/>
                <strong>Habitación:</strong> {coupon.habitacion}<br/>
                <strong>Check-in:</strong> {coupon.checkin} · <strong>Check-out:</strong> {coupon.checkout}<br/>
                <strong>Noches:</strong> {coupon.nights} · <strong>ID:</strong> {coupon.id}
              </div>
              <div className="ctotal">{fmt(coupon.total)}</div>
              <div className="cinfo" style={{fontSize:"11px",opacity:0.45}}>Validez: 72 horas · No transferible</div>
              <br/>
              <button className="cprint" onClick={()=>window.print()}>🖨 Imprimir</button>
              <button className="bout" style={{color:"var(--mut2)",borderColor:"var(--b1)",marginTop:8}} onClick={onClose}>Cerrar</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Login({ setAdminOn, setPage }) {
  const [u,setU]=useState(""); const [p,setP]=useState(""); const [err,setErr]=useState("");
  const go = () => { if(u==="admin.turismo"&&p==="pfa2024"){setAdminOn(true);setPage("admin")} else setErr("Credenciales incorrectas. Acceso denegado."); };
  return (
    <div className="lwrap">
      <div className="lorb"/>
      <div className="lcard">
        <div className="llogo">
          <div className="lshield">🛡️</div>
          <div className="lbadge">Acceso restringido</div>
        </div>
        <div className="ltitle">Panel de Agentes</div>
        <div className="lsub">Solo para agentes de turismo autorizados del Círculo de Suboficiales PFA</div>
        <div className="fg"><label className="fl">Usuario</label><input className="fi" placeholder="usuario.agente" value={u} onChange={e=>setU(e.target.value)}/></div>
        <div className="fg"><label className="fl">Contraseña</label><input className="fi" type="password" placeholder="••••••••" value={p} onChange={e=>setP(e.target.value)} onKeyDown={e=>e.key==="Enter"&&go()}/></div>
        {err&&<div className="lerr">⚠ {err}</div>}
        <button className="bfull" onClick={go}>Iniciar sesión</button>
        <button className="bout" onClick={()=>setPage("home")}>← Volver al inicio</button>
        <div className="lhint">Demo: <strong>admin.turismo</strong> / <strong>pfa2024</strong></div>
      </div>
    </div>
  );
}

function Admin({ tab, setTab, res, setPage, setAdminOn }) {
  const total = res.reduce((s,r)=>s+r.total,0);
  const sides = [
    {id:"dash",ic:"◈",lb:"Dashboard"},
    {id:"res",ic:"≡",lb:"Reservas"},
    {id:"hotels",ic:"⌂",lb:"Hoteles"},
    {id:"aff",ic:"◉",lb:"Afiliados"},
  ];
  return (
    <div className="alayout">
      <aside className="aside">
        <div className="aside-logo">
          <div className="aside-logo-icon">🛡️</div>
          <div className="aside-logo-txt">Admin Panel</div>
        </div>
        <div className="sglbl">General</div>
        {sides.map(i=><div key={i.id} className={`si ${tab===i.id?"on":""}`} onClick={()=>setTab(i.id)}><span className="sico">{i.ic}</span>{i.lb}</div>)}
        <div className="sglbl">Sistema</div>
        <div className="si" onClick={()=>setPage("home")}><span className="sico">↗</span>Ver sitio</div>
        <div className="si" onClick={()=>{setAdminOn(false);setPage("home")}}><span className="sico">⇥</span>Cerrar sesión</div>
      </aside>
      <main className="amain">
        {tab==="dash"&&<Dash res={res} total={total}/>}
        {tab==="res"&&<Ress res={res}/>}
        {tab==="hotels"&&<HAdmin/>}
        {tab==="aff"&&<AffAdmin/>}
      </main>
    </div>
  );
}

function Dash({ res, total }) {
  const conf=res.filter(r=>r.estado==="confirmada").length, pend=res.filter(r=>r.estado==="pendiente").length;
  return <>
    <div className="aptitle">Dashboard</div><div className="apsub">Resumen del sistema de turismo PFA</div>
    <div className="sgrid">
      {[{l:"Total Reservas",v:res.length,s:"Historial completo"},{l:"Confirmadas",v:conf,s:"Listas para viajar"},{l:"Pendientes",v:pend,s:"Esperando pago"},{l:"Facturación",v:fmt(total),s:"Ingresos totales"}].map(s=>(
        <div key={s.l} className="sc"><div className="slbl">{s.l}</div><div className="sval">{s.v}</div><div className="ssub">{s.s}</div></div>
      ))}
    </div>
    <div className="ac"><div className="act">Últimas reservas</div>
      <div className="tw"><table>
        <thead><tr><th>ID</th><th>Afiliado</th><th>Hotel</th><th>Fechas</th><th>Total</th><th>Estado</th></tr></thead>
        <tbody>{[...res].reverse().slice(0,6).map(r=>(
          <tr key={r.id}><td><strong>{r.id}</strong></td><td>{r.afiliado}</td><td>{r.hotel}</td>
          <td style={{fontSize:"11.5px"}}>{r.checkin} → {r.checkout}</td>
          <td><strong>{fmt(r.total)}</strong></td>
          <td><span className={`badge ${r.estado==="confirmada"?"bg":r.estado==="pendiente"?"by":"bb"}`}>{r.estado}</span></td></tr>
        ))}</tbody>
      </table></div>
    </div>
  </>;
}

function Ress({ res }) {
  const [q,setQ]=useState("");
  const f=res.filter(r=>[r.afiliado,r.hotel,r.coupon,r.id].some(v=>v.toLowerCase().includes(q.toLowerCase())));
  return <>
    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:"1rem",marginBottom:"1.5rem"}}>
      <div><div className="aptitle">Reservas</div><div className="apsub">{res.length} reservas registradas</div></div>
      <input className="sinput" placeholder="🔍 Buscar..." value={q} onChange={e=>setQ(e.target.value)}/>
    </div>
    <div className="ac"><div className="tw"><table>
      <thead><tr><th>ID</th><th>Afiliado</th><th>Hotel</th><th>Habitación</th><th>Check-in</th><th>Check-out</th><th>Total</th><th>Cupón</th><th>Estado</th></tr></thead>
      <tbody>{f.map(r=>(
        <tr key={r.id}><td><strong>{r.id}</strong></td><td>{r.afiliado}</td><td>{r.hotel}</td><td>{r.habitacion}</td>
        <td style={{fontSize:"11.5px"}}>{r.checkin}</td><td style={{fontSize:"11.5px"}}>{r.checkout}</td>
        <td><strong>{fmt(r.total)}</strong></td>
        <td style={{fontFamily:"monospace",fontSize:"11px",color:"var(--gold)"}}>{r.coupon}</td>
        <td><span className={`badge ${r.estado==="confirmada"?"bg":r.estado==="pendiente"?"by":"bb"}`}>{r.estado}</span></td></tr>
      ))}</tbody>
    </table></div></div>
  </>;
}

function HAdmin() {
  return <>
    <div className="aptitle">Hoteles</div><div className="apsub">Inventario hotelero y precios</div>
    {HOTELS.map(h=>(
      <div key={h.id} className="ac">
        <div style={{display:"flex",gap:"1.15rem",marginBottom:"0.9rem",alignItems:"center",flexWrap:"wrap"}}>
          <img src={h.image} alt={h.name} style={{width:96,height:64,objectFit:"cover",borderRadius:9,border:"1px solid var(--b1)"}}/>
          <div>
            <div style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:"1.05rem"}}>{h.name}</div>
            <div style={{fontSize:"11.5px",color:"var(--mut)",marginTop:2}}>📍 {h.location} · {"★".repeat(h.stars)}</div>
            <div style={{fontSize:"10.5px",color:h.color,marginTop:3,fontWeight:700}}>{h.tag}</div>
          </div>
        </div>
        <div className="tw"><table>
          <thead><tr><th>Habitación</th><th>Cap.</th><th>Descripción</th><th>Precio/noche</th></tr></thead>
          <tbody>{h.rooms.map(r=>(
            <tr key={r.id}><td><strong>{r.type}</strong></td><td>{r.capacity} pers.</td>
            <td style={{color:"var(--mut)",fontSize:"12px"}}>{r.description}</td>
            <td><strong style={{color:"var(--gold)"}}>{fmt(r.price)}</strong></td></tr>
          ))}</tbody>
        </table></div>
      </div>
    ))}
  </>;
}

function AffAdmin() {
  return <>
    <div className="aptitle">Afiliados</div><div className="apsub">Base de datos de afiliados (demo)</div>
    <div className="ac">
      <div className="tw"><table>
        <thead><tr><th>DNI / N° Afiliado</th><th>Nombre</th><th>Rango</th><th>Estado</th></tr></thead>
        <tbody>{Object.entries(AFFILIATES).map(([dni,a])=>(
          <tr key={dni}><td style={{fontFamily:"monospace",fontWeight:700}}>{dni}</td>
          <td>{a.name}</td><td style={{color:"var(--mut)",fontSize:"12px"}}>{a.rank}</td>
          <td><span className={`badge ${a.status==="activo"?"bg":"br"}`}>{a.status}</span></td></tr>
        ))}</tbody>
      </table></div>
      <div style={{marginTop:"0.9rem",padding:"0.9rem 1rem",background:"rgba(91,140,247,0.05)",border:"1px solid rgba(91,140,247,0.14)",borderRadius:9,fontSize:"12px",color:"var(--mut)"}}>
        💡 DNIs de prueba: <strong style={{color:"var(--txt)"}}>12345678 · 87654321 · 11223344</strong>
      </div>
    </div>
  </>;
}
