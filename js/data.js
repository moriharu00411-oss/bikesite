const BIKES = [
  {
    id: 1,
    name: "Honda CB650R",
    brand: "Honda",
    category: "ネイキッド",
    year: 2024,
    price: 1050000,
    mileage: 3200,
    engine: "649cc 並列4気筒",
    power: "95PS",
    torque: "64Nm",
    color: "マットフラットクロームシルバー",
    condition: "中古",
    description: "Honda CB650Rは洗練されたネオスポーツカフェスタイルと優れた走行性能を両立した一台です。649ccの並列4気筒エンジンは高回転域まで滑らかに吹け上がり、日常の街乗りからツーリングまで幅広いシーンで活躍します。LEDライト全採用の精悍なデザインも魅力。",
    features: ["LEDヘッドライト", "クイックシフター", "スマートキー", "ABS"],
    images: [
      "https://placehold.co/800x500/1a1a2e/e94560?text=Honda+CB650R",
      "https://placehold.co/800x500/16213e/e94560?text=CB650R+Side",
      "https://placehold.co/800x500/0f3460/e94560?text=CB650R+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/e94560?text=Honda+CB650R",
    badge: "おすすめ"
  },
  {
    id: 2,
    name: "Yamaha MT-09",
    brand: "Yamaha",
    category: "ネイキッド",
    year: 2023,
    price: 1180000,
    mileage: 8500,
    engine: "890cc 並列3気筒",
    power: "119PS",
    torque: "93Nm",
    color: "アイコニックホワイト",
    condition: "中古",
    description: "Yamaha MT-09はCP3エンジンが生み出す鋭いトルク特性と軽量フレームによる圧倒的な運動性能を誇るハイパーネイキッドです。2023年モデルはフルカラーTFTメーターやクイックシフター標準装備と充実した装備を持ちます。",
    features: ["TFTフルカラーメーター", "クイックシフター", "トラクションコントロール", "ABS"],
    images: [
      "https://placehold.co/800x500/1a1a2e/f5a623?text=Yamaha+MT-09",
      "https://placehold.co/800x500/16213e/f5a623?text=MT-09+Side",
      "https://placehold.co/800x500/0f3460/f5a623?text=MT-09+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/f5a623?text=Yamaha+MT-09",
    badge: "人気"
  },
  {
    id: 3,
    name: "Kawasaki Z900",
    brand: "Kawasaki",
    category: "ネイキッド",
    year: 2024,
    price: 1260000,
    mileage: 1200,
    engine: "948cc 並列4気筒",
    power: "125PS",
    torque: "98.6Nm",
    color: "メタリックグラビティグレー",
    condition: "中古",
    description: "Kawasaki Z900は948ccの高性能エンジンをZスピリットの凝縮された精悍なボディに搭載した本格スーパーネイキッドです。走行距離極めて少なく、コンディション抜群の一台。",
    features: ["電子制御スロットル", "パワーモード", "トラクションコントロール", "ABS"],
    images: [
      "https://placehold.co/800x500/1a1a2e/39ff14?text=Kawasaki+Z900",
      "https://placehold.co/800x500/16213e/39ff14?text=Z900+Side",
      "https://placehold.co/800x500/0f3460/39ff14?text=Z900+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/39ff14?text=Kawasaki+Z900",
    badge: "新着"
  },
  {
    id: 4,
    name: "Suzuki GSX-S750",
    brand: "Suzuki",
    category: "ネイキッド",
    year: 2022,
    price: 880000,
    mileage: 12400,
    engine: "749cc 並列4気筒",
    power: "114PS",
    torque: "81Nm",
    color: "グラスサンダーグレーメタリック",
    condition: "中古",
    description: "Suzuki GSX-S750はGSX-R750のエンジンをベースとした高回転型スポーツネイキッドです。スタイリッシュなデザインと扱いやすいパワー特性でツーリングからサーキットまで幅広く楽しめます。",
    features: ["トラクションコントロール", "ABS", "ローRPMアシスト"],
    images: [
      "https://placehold.co/800x500/1a1a2e/00b4d8?text=Suzuki+GSX-S750",
      "https://placehold.co/800x500/16213e/00b4d8?text=GSX-S750+Side",
      "https://placehold.co/800x500/0f3460/00b4d8?text=GSX-S750+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/00b4d8?text=Suzuki+GSX-S750",
    badge: null
  },
  {
    id: 5,
    name: "Honda Africa Twin",
    brand: "Honda",
    category: "アドベンチャー",
    year: 2024,
    price: 1690000,
    mileage: 5600,
    engine: "1084cc 並列2気筒",
    power: "102PS",
    torque: "105Nm",
    color: "パールグレアホワイト",
    condition: "中古",
    description: "Honda Africa Twinは世界中のあらゆる道を征服するために生まれたアドベンチャーバイクの頂点です。DCT（デュアルクラッチトランスミッション）採用で操作の幅が広がり、オフロードからハイウェイまで快適にこなします。",
    features: ["DCT", "DCMS", "オフロードモード", "電動スクリーン", "グリップヒーター"],
    images: [
      "https://placehold.co/800x500/1a1a2e/ff6b6b?text=Honda+Africa+Twin",
      "https://placehold.co/800x500/16213e/ff6b6b?text=Africa+Twin+Side",
      "https://placehold.co/800x500/0f3460/ff6b6b?text=Africa+Twin+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/ff6b6b?text=Honda+Africa+Twin",
    badge: "おすすめ"
  },
  {
    id: 6,
    name: "BMW R 1250 GS",
    brand: "BMW",
    category: "アドベンチャー",
    year: 2023,
    price: 2380000,
    mileage: 9800,
    engine: "1254cc 水平対向2気筒",
    power: "136PS",
    torque: "143Nm",
    color: "オーシャンブルーメタリック",
    condition: "中古",
    description: "BMW R 1250 GSはアドベンチャーバイクのベンチマーク的存在です。ShiftCamテクノロジーによる可変バルブタイミングが優れた性能と燃費を両立。電子制御サスペンション（DDC）装備の豪華仕様。",
    features: ["DDC電子制御サス", "ShiftCam", "ヒルスタートコントロール", "クルーズコントロール", "TFTメーター"],
    images: [
      "https://placehold.co/800x500/1a1a2e/4ecdc4?text=BMW+R1250GS",
      "https://placehold.co/800x500/16213e/4ecdc4?text=R1250GS+Side",
      "https://placehold.co/800x500/0f3460/4ecdc4?text=R1250GS+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/4ecdc4?text=BMW+R1250GS",
    badge: "プレミアム"
  },
  {
    id: 7,
    name: "Ducati Panigale V4",
    brand: "Ducati",
    category: "スーパースポーツ",
    year: 2023,
    price: 3480000,
    mileage: 4200,
    engine: "1103cc V型4気筒",
    power: "214PS",
    torque: "124Nm",
    color: "ドゥカティレッド",
    condition: "中古",
    description: "Ducati Panigale V4はMotoGPマシンDesmosediciのDNAを受け継ぐ究極のスーパースポーツです。214PSのV4エンジンとウイングレットが生み出すダウンフォースで次元の違う走りを体験できます。",
    features: ["コーナリングABS", "DTC（トラクションコントロール）", "クイックシフター", "ウイングレット", "データロガー"],
    images: [
      "https://placehold.co/800x500/1a1a2e/ff0000?text=Ducati+Panigale+V4",
      "https://placehold.co/800x500/16213e/ff0000?text=Panigale+V4+Side",
      "https://placehold.co/800x500/0f3460/ff0000?text=Panigale+V4+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/ff0000?text=Ducati+Panigale+V4",
    badge: "プレミアム"
  },
  {
    id: 8,
    name: "Yamaha YZF-R7",
    brand: "Yamaha",
    category: "スーパースポーツ",
    year: 2022,
    price: 1050000,
    mileage: 6700,
    engine: "689cc 並列2気筒",
    power: "73.4PS",
    torque: "67Nm",
    color: "アイコニックホワイト",
    condition: "中古",
    description: "Yamaha YZF-R7はMotoGP由来のデザインを持つミドルクラススーパースポーツです。CP2エンジンのフレキシブルなトルク特性で初心者から上級者まで楽しめる一台。サーキット走行にも最適。",
    features: ["ABS", "スリッパークラッチ", "フルアジャスタブルサスペンション"],
    images: [
      "https://placehold.co/800x500/1a1a2e/0066ff?text=Yamaha+YZF-R7",
      "https://placehold.co/800x500/16213e/0066ff?text=YZF-R7+Side",
      "https://placehold.co/800x500/0f3460/0066ff?text=YZF-R7+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/0066ff?text=Yamaha+YZF-R7",
    badge: null
  },
  {
    id: 9,
    name: "Harley-Davidson Sportster S",
    brand: "Harley-Davidson",
    category: "クルーザー",
    year: 2023,
    price: 2180000,
    mileage: 3800,
    engine: "1252cc Revolution Max",
    power: "121PS",
    torque: "127Nm",
    color: "ビビッドブラック",
    condition: "中古",
    description: "Harley-Davidson Sportster Sは新設計のRevolution Maxエンジンを搭載した次世代クルーザーです。クラシカルなスタイルと最新の電子制御技術が融合した、新しい時代のハーレーを体感できます。",
    features: ["ライドモード", "トラクションコントロール", "コーナリングABS", "TFTメーター"],
    images: [
      "https://placehold.co/800x500/1a1a2e/ffd700?text=Harley+Sportster+S",
      "https://placehold.co/800x500/16213e/ffd700?text=Sportster+S+Side",
      "https://placehold.co/800x500/0f3460/ffd700?text=Sportster+S+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/ffd700?text=Harley+Sportster+S",
    badge: "人気"
  },
  {
    id: 10,
    name: "Honda Rebel 500",
    brand: "Honda",
    category: "クルーザー",
    year: 2024,
    price: 780000,
    mileage: 1800,
    engine: "471cc 並列2気筒",
    power: "46PS",
    torque: "43.3Nm",
    color: "マットジーンズブルーメタリック",
    condition: "中古",
    description: "Honda Rebel 500はアメリカンスタイルと現代的なデザインを融合させた人気クルーザーです。扱いやすいエンジン特性とローシートポジションで初心者から女性ライダーにも人気の一台。",
    features: ["ABS", "ホンダセレクタブルトルクコントロール", "LEDヘッドライト"],
    images: [
      "https://placehold.co/800x500/1a1a2e/00aaff?text=Honda+Rebel+500",
      "https://placehold.co/800x500/16213e/00aaff?text=Rebel+500+Side",
      "https://placehold.co/800x500/0f3460/00aaff?text=Rebel+500+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/00aaff?text=Honda+Rebel+500",
    badge: "新着"
  },
  {
    id: 11,
    name: "Kawasaki Ninja ZX-10R",
    brand: "Kawasaki",
    category: "スーパースポーツ",
    year: 2024,
    price: 2080000,
    mileage: 2100,
    engine: "998cc 並列4気筒",
    power: "203PS",
    torque: "115Nm",
    color: "ライムグリーン",
    condition: "中古",
    description: "Kawasaki Ninja ZX-10Rは世界スーパーバイク選手権（WSB）で活躍する最強スーパースポーツです。203PSの超高出力エンジンとKIBS（カワサキインテリジェントアンチロックブレーキシステム）が融合した究極の一台。",
    features: ["KIBS", "KCMF", "クイックシフター", "コーナリングライト", "オーリンズサスペンション"],
    images: [
      "https://placehold.co/800x500/1a1a2e/7fff00?text=Kawasaki+ZX-10R",
      "https://placehold.co/800x500/16213e/7fff00?text=ZX-10R+Side",
      "https://placehold.co/800x500/0f3460/7fff00?text=ZX-10R+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/7fff00?text=Kawasaki+ZX-10R",
    badge: "プレミアム"
  },
  {
    id: 12,
    name: "BMW S 1000 RR",
    brand: "BMW",
    category: "スーパースポーツ",
    year: 2023,
    price: 3280000,
    mileage: 7200,
    engine: "999cc 並列4気筒",
    power: "210PS",
    torque: "113Nm",
    color: "M Motorsport",
    condition: "中古",
    description: "BMW S 1000 RRはBMW Motorradが誇る最強スーパースポーツです。ShiftCamとDDCサスペンションを標準装備し、サーキットでも公道でも最高のパフォーマンスを発揮します。",
    features: ["DDC電子制御サス", "ShiftCam", "ダイナミックトラクションコントロール", "クイックシフター", "レース専用モード"],
    images: [
      "https://placehold.co/800x500/1a1a2e/ff4500?text=BMW+S1000RR",
      "https://placehold.co/800x500/16213e/ff4500?text=S1000RR+Side",
      "https://placehold.co/800x500/0f3460/ff4500?text=S1000RR+Detail"
    ],
    thumbnail: "https://placehold.co/400x280/1a1a2e/ff4500?text=BMW+S1000RR",
    badge: "プレミアム"
  },
  {
    id: 13,
    name: "Kawasaki Ninja 650",
    brand: "Kawasaki",
    category: "スーパースポーツ",
    year: 2025,
    price: 1045000,
    mileage: 0,
    engine: "649cc 並列2気筒",
    power: "67PS",
    torque: "64Nm",
    color: "メタリックスパークブラック",
    condition: "新車",
    description: "Kawasaki Ninja 650は2025年モデルのスポーツバイクです。649ccの並列2気筒エンジンは扱いやすいトルク特性を持ち、日常の街乗りからツーリングまで幅広く活躍します。シャープなフルカウルデザインと優れた燃費性能を両立した一台です。",
    features: ["ABS", "トラクションコントロール", "LEDヘッドライト", "スマートフォン連携"],
    images: [
      "https://www.goobike.com/newbike/material/img/model/221_kawasaki_ninja650_2025_black.jpg",
      "https://placehold.co/800x500/16213e/39ff14?text=Ninja+650+Side",
      "https://placehold.co/800x500/0f3460/39ff14?text=Ninja+650+Detail"
    ],
    thumbnail: "https://www.goobike.com/newbike/material/img/model/221_kawasaki_ninja650_2025_black.jpg",
    badge: "新着"
  }
];

const CATEGORIES = ["すべて", "ネイキッド", "アドベンチャー", "スーパースポーツ", "クルーザー"];
const BRANDS = ["すべて", "Honda", "Yamaha", "Kawasaki", "Suzuki", "Ducati", "BMW", "Harley-Davidson"];

function formatPrice(price) {
  return price.toLocaleString('ja-JP') + '円';
}

function formatMileage(mileage) {
  return mileage.toLocaleString('ja-JP') + 'km';
}

function getBikeById(id) {
  return BIKES.find(b => b.id === parseInt(id));
}
