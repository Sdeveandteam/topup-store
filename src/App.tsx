import React, { useState } from 'react';

interface Package {
  id: string;
  name: string;
  price: number;
}

interface Game {
  id: string;
  name: string;
  publisher: string;
  image: string;
  hasZoneId: boolean;
  packages: Package[];
}

interface PaymentMethod {
  id: string;
  name: string;
  category: 'qris' | 'va' | 'ewallet' | 'bank';
  icon: string;
}

const GAMES_DATA: Game[] = [
  {
    id: 'mlbb',
    name: 'Mobile Legends',
    publisher: 'Moonton',
    image: 'https://upload.wikimedia.org/wikipedia/id/c/c2/Mobile_Legends_Bang_Bang_logo.png',
    hasZoneId: true,
    packages: [
      { id: 'ml_86', name: '86 Diamonds', price: 20000 },
      { id: 'ml_172', name: '172 Diamonds', price: 40000 },
      { id: 'ml_257', name: '257 Diamonds', price: 60000 },
      { id: 'ml_706', name: '706 Diamonds', price: 150000 },
    ],
  },
  {
    id: 'ff',
    name: 'Free Fire',
    publisher: 'Garena',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Garena_Free_Fire_logo.svg',
    hasZoneId: false,
    packages: [
      { id: 'ff_100', name: '100 Diamonds', price: 15000 },
      { id: 'ff_355', name: '355 Diamonds', price: 50000 },
      { id: 'ff_720', name: '720 Diamonds', price: 100000 },
    ],
  },
  {
    id: 'pubgm',
    name: 'PUBG Mobile',
    publisher: 'Tencent Games',
    image: 'https://upload.wikimedia.org/wikipedia/commons/a/ab/PUBG_Mobile_logo.svg',
    hasZoneId: false,
    packages: [
      { id: 'pubg_60', name: '60 UC', price: 14500 },
      { id: 'pubg_325', name: '325 UC', price: 75000 },
      { id: 'pubg_660', name: '660 UC', price: 150000 },
    ],
  },
  {
    id: 'genshin',
    name: 'Genshin Impact',
    publisher: 'COGNOSPHERE',
    image: 'https://upload.wikimedia.org/wikipedia/commons/5/5d/Genshin_Impact_logo.svg',
    hasZoneId: true,
    packages: [
      { id: 'gi_60', name: '60 Genesis Crystals', price: 16000 },
      { id: 'gi_300', name: '300 Genesis Crystals', price: 79000 },
    ],
  },
  {
    id: 'roblox',
    name: 'Roblox',
    publisher: 'Roblox Corp',
    image: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Roblox_player_icon_2022.svg',
    hasZoneId: false,
    packages: [
      { id: 'rblx_80', name: '80 Robux', price: 15000 },
      { id: 'rblx_400', name: '400 Robux', price: 75000 },
    ],
  },
  {
    id: 'valorant',
    name: 'Valorant',
    publisher: 'Riot Games',
    image: 'https://upload.wikimedia.org/wikipedia/commons/f/fc/Valorant_logo_-_Vector.svg',
    hasZoneId: false,
    packages: [
      { id: 'val_300', name: '300 VP', price: 35000 },
      { id: 'val_625', name: '625 VP', price: 70000 },
    ],
  },
];

const PAYMENT_METHODS: PaymentMethod[] = [
  // QRIS
  { id: 'qris', name: 'QRIS (All E-Wallet & Bank)', category: 'qris', icon: '📱' },
  // E-Wallet
  { id: 'dana', name: 'DANA', category: 'ewallet', icon: '💙' },
  { id: 'gopay', name: 'GoPay', category: 'ewallet', icon: '💚' },
  { id: 'ovo', name: 'OVO', category: 'ewallet', icon: '💜' },
  { id: 'shopeepay', name: 'ShopeePay', category: 'ewallet', icon: '🧡' },
  // Virtual Account
  { id: 'va_bca', name: 'BCA Virtual Account', category: 'va', icon: '🏦' },
  { id: 'va_mandiri', name: 'Mandiri Virtual Account', category: 'va', icon: '🏦' },
  { id: 'va_bri', name: 'BRI Virtual Account', category: 'va', icon: '🏦' },
  // Transfer Bank
  { id: 'bank_tf', name: 'Transfer Bank Manual', category: 'bank', icon: '💳' },
];

export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [userId, setUserId] = useState('');
  const [zoneId, setZoneId] = useState('');
  const [selectedPkg, setSelectedPkg] = useState<Package | null>(null);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGame) return;
    if (!userId || (selectedGame.hasZoneId && !zoneId) || !selectedPkg || !selectedPayment) {
      alert('Mohon lengkapi Data Akun, Nominal Top Up, dan Metode Pembayaran!');
      return;
    }
    alert(
      `RINGKASAN PESANAN\n` +
      `---------------------\n` +
      `Game: ${selectedGame.name}\n` +
      `User ID: ${userId} ${selectedGame.hasZoneId ? `(${zoneId})` : ''}\n` +
      `Item: ${selectedPkg.name}\n` +
      `Metode: ${selectedPayment.name}\n` +
      `Total Tagihan: Rp ${selectedPkg.price.toLocaleString('id-ID')}`
    );
  };

  return (
    <div className="min-h-screen bg-[#120a24] text-white font-sans pb-12">
      
      {/* Header Store */}
      <div className="bg-[#1c1038] border-b border-[#2e1a5a] p-4 text-center sticky top-0 z-50 shadow-md">
        <h1 className="text-lg font-black tracking-widest text-purple-400">CODAPAY STORE</h1>
      </div>

      <div className="max-w-md mx-auto p-4 space-y-6">
        
        {/* Katalog Game (Beranda) */}
        {!selectedGame ? (
          <div className="space-y-4">
            <h2 className="text-xl font-bold tracking-wide">POPULER</h2>
            
            <div className="grid grid-cols-3 gap-3">
              {GAMES_DATA.map((game) => (
                <div
                  key={game.id}
                  onClick={() => {
                    setSelectedGame(game);
                    setSelectedPkg(null);
                    setSelectedPayment(null);
                  }}
                  className="bg-[#1c1038] rounded-2xl overflow-hidden cursor-pointer border border-[#2e1a5a] hover:border-purple-500 transition-all flex flex-col justify-between shadow-lg"
                >
                  <div className="w-full h-32 bg-slate-900/60 p-3 flex items-center justify-center">
                    <img
                      src={game.image}
                      alt={game.name}
                      className="max-h-full max-w-full object-contain filter drop-shadow"
                    />
                  </div>

                  <div className="p-2.5 text-center bg-[#1c1038]">
                    <p className="font-semibold text-xs text-slate-100 line-clamp-1">{game.name}</p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{game.publisher}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Form Top-Up Game Terpilih */
          <div className="space-y-4">
            <button
              onClick={() => setSelectedGame(null)}
              className="text-xs text-purple-400 hover:underline flex items-center gap-1 font-semibold"
            >
              ← Kembali ke Beranda
            </button>

            {/* Header Game Banner */}
            <div className="bg-[#1c1038] border border-[#2e1a5a] rounded-2xl p-4 flex items-center gap-4 shadow-lg">
              <div className="w-16 h-16 bg-slate-900 rounded-xl p-2 flex items-center justify-center border border-purple-500/30">
                <img src={selectedGame.image} alt={selectedGame.name} className="max-h-full object-contain" />
              </div>
              <div>
                <h2 className="text-lg font-bold">{selectedGame.name}</h2>
                <p className="text-slate-400 text-xs">{selectedGame.publisher} • Instant Auto</p>
              </div>
            </div>

            <form onSubmit={handleCheckout} className="space-y-4">
              
              {/* Step 1: Input Account ID */}
              <div className="bg-[#1c1038] border border-[#2e1a5a] rounded-2xl p-4 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="bg-purple-600 w-5 h-5 rounded-full flex items-center justify-center text-xs">1</span>
                  Masukkan Data Akun
                </div>
                <div className={`grid ${selectedGame.hasZoneId ? 'grid-cols-2' : 'grid-cols-1'} gap-2`}>
                  <input
                    type="text"
                    placeholder="User ID"
                    value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                    className="bg-[#120a24] border border-[#2e1a5a] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-purple-500 w-full"
                  />
                  {selectedGame.hasZoneId && (
                    <input
                      type="text"
                      placeholder="Zone ID"
                      value={zoneId}
                      onChange={(e) => setZoneId(e.target.value)}
                      className="bg-[#120a24] border border-[#2e1a5a] rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-purple-500 w-full"
                    />
                  )}
                </div>
              </div>

              {/* Step 2: Pilih Nominal */}
              <div className="bg-[#1c1038] border border-[#2e1a5a] rounded-2xl p-4 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="bg-purple-600 w-5 h-5 rounded-full flex items-center justify-center text-xs">2</span>
                  Pilih Nominal Top Up
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {selectedGame.packages.map((pkg) => (
                    <div
                      key={pkg.id}
                      onClick={() => setSelectedPkg(pkg)}
                      className={`border rounded-xl p-3 cursor-pointer transition-all ${
                        selectedPkg?.id === pkg.id
                          ? 'border-purple-500 bg-purple-500/20'
                          : 'border-[#2e1a5a] bg-[#120a24] hover:border-slate-600'
                      }`}
                    >
                      <p className="font-bold text-xs">{pkg.name}</p>
                      <p className="text-purple-400 text-xs mt-1">Rp {pkg.price.toLocaleString('id-ID')}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Step 3: Pilih Metode Pembayaran */}
              <div className="bg-[#1c1038] border border-[#2e1a5a] rounded-2xl p-4 space-y-3 shadow-lg">
                <div className="flex items-center gap-2 text-sm font-semibold">
                  <span className="bg-purple-600 w-5 h-5 rounded-full flex items-center justify-center text-xs">3</span>
                  Pilih Pembayaran
                </div>

                {/* QRIS */}
                <div className="space-y-1">
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">QRIS</p>
                  {PAYMENT_METHODS.filter((p) => p.category === 'qris').map((pay) => (
                    <div
                      key={pay.id}
                      onClick={() => setSelectedPayment(pay)}
                      className={`border rounded-xl p-3 cursor-pointer flex items-center justify-between transition-all ${
                        selectedPayment?.id === pay.id
                          ? 'border-purple-500 bg-purple-500/20'
                          : 'border-[#2e1a5a] bg-[#120a24] hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-center gap-2 text-xs font-medium">
                        <span>{pay.icon}</span>
                        <span>{pay.name}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* E-Wallet */}
                <div className="space-y-1 pt-2">
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">E-Wallet</p>
                  <div className="grid grid-cols-2 gap-2">
                    {PAYMENT_METHODS.filter((p) => p.category === 'ewallet').map((pay) => (
                      <div
                        key={pay.id}
                        onClick={() => setSelectedPayment(pay)}
                        className={`border rounded-xl p-2.5 cursor-pointer flex items-center gap-2 transition-all ${
                          selectedPayment?.id === pay.id
                            ? 'border-purple-500 bg-purple-500/20'
                            : 'border-[#2e1a5a] bg-[#120a24] hover:border-slate-600'
                        }`}
                      >
                        <span className="text-xs">{pay.icon}</span>
                        <span className="text-xs font-medium">{pay.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Virtual Account */}
                <div className="space-y-1 pt-2">
                  <p className="text-[11px] text-slate-400 font-semibold uppercase tracking-wider">Virtual Account</p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {PAYMENT_METHODS.filter((p) => p.category === 'va').map((pay) => (
                      <div
                        key={pay.id}
                        onClick={() => setSelectedPayment(pay)}
                        className={`border rounded-xl p-2.5 cursor-pointer flex items-center gap-2 transition-all ${
                          selectedPayment?.id === pay.id
                            ? 'border-purple-500 bg-purple-500/20'
                            : 'border-[#2e1a5a] bg-[#120a24] hover:border-slate-600'
                        }`}
                      >
                        <span className="text-xs">{pay.icon}</span>
                        <span className="text-xs font-medium">{pay.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Tombol Beli */}
              <button
                type="submit"
                className="w-full bg-purple-600 hover:bg-purple-500 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all"
              >
                Beli Sekarang
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
}

