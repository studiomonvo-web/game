/* Peta taman: pilih jenjang, tebak (hipotesis), buktikan, kartu ilmu, dan Coding */
(()=>{
const find=k=>typeof k=='number'?k:S.findIndex((x,i)=>i>11&&x.body().includes(P[k]));
// [adegan, ikon, judul, pertanyaan, [pilihan, benar pertama], rumus, inti, contoh, aman]
const DB={
SD:[
[0,'','Ubi Panas','Kenapa bagian dalam ubi masih panas?',['Daging ubi lambat menghantarkan kalor','Ubi membuat api sendiri'],'Q = m · c · ΔT','Kalor pindah dari yang panas ke yang dingin. Meniup mengusir udara hangat dan mempercepat penguapan.','Ubi 200 g turun 90→50 °C melepas ±27.000 J (c ≈ 3.400 J/kg°C).','Belah, tunggu, tiup, baru gigit.'],
[7,'','Balon','Apa yang bertambah saat balon ditiup?',['Jumlah partikel udara di dalamnya','Berat karetnya'],'P · V = n · R · T','Partikel udara menumbuk dinding dari segala arah. Karet melar sampai batasnya, lalu robek.','Diameter 2× lipat berarti volume 8× lipat.','Berhenti meniup sebelum karet terasa tegang.'],
['esbatu','','Es Batu','Berapa suhu es yang sedang mencair (tekanan normal)?',['0 °C','10 °C'],'Q = m · L  (L = 334 J/g)','Saat mencair, kalor dipakai melepas ikatan antarmolekul, bukan menaikkan suhu.','20 g es butuh ±6.700 J untuk mencair.','Es itu keras. Jangan dilempar ke orang.'],
['telur','','Telur','Kenapa telur pecah saat membentur tembok?',['Gaya besar terpusat di area kecil','Tembok menyedot telur'],'P = F / A','Makin kecil luas sentuh, makin besar tekanan. Cangkang retak di titik benturan.','10 N pada 1 cm² = 100.000 Pa.','Lempar telur cuma di simulasi, ya.']],
SMP:[
[11,'','Soda','Kenapa soda kocok menyembur saat dibuka?',['Banyak inti gelembung, CO₂ lepas serentak','Jumlah CO₂ jadi bertambah'],'C = k · P  (hukum Henry)','Tekanan turun saat dibuka, kelarutan CO₂ turun. Gelembung kecil hasil kocokan jadi tempat gas keluar cepat.','Tekanan kaleng biasanya beberapa atmosfer.','Diamkan dulu, buka jauh dari wajah.'],
['lilin','','Lilin','Apa tiga syarat api menyala?',['Bahan bakar, oksigen, panas','Lilin, angin, air'],'C₂₅H₅₂ + 38 O₂ → 25 CO₂ + 26 H₂O','Yang terbakar adalah uap lilin. Hilangkan satu syarat, api padam.','Gelas tertutup memutus pasokan oksigen.','Jauhkan dari kertas dan tirai.'],
['tangga','','Tangga','Kapan tangga mudah terguling?',['Saat pusat berat keluar dari tumpuan','Saat warnanya cokelat'],'τ = F · d','Momen gaya memutar tangga. Makin jauh badan dari sumbu, makin besar putarannya.','Aturan 4:1, naik 4 m, kaki tangga 1 m dari dinding.','Selalu ada yang menahan.'],
['helm','','Sepeda','Apa tugas helm saat jatuh?',['Memperlama waktu benturan','Menambah kecepatan'],'Ek = ½mv² ;  F = Δp / Δt','Busa helm remuk sehingga kepala berhenti lebih lambat. Gaya rata-rata jadi lebih kecil.','30 kg pada 5 m/s punya energi 375 J.','Tali dagu terpasang pas.']],
SMA:[
['bola','','Parabola','Sudut lempar terjauh (tanpa udara, tinggi sama)?',['45°','80°'],'R = v² · sin 2θ / g','Gerak mendatar konstan, gerak tegak dipercepat gravitasi. Keduanya bebas satu sama lain.','v = 10 m/s, θ = 45° → R ≈ 10,2 m.','Lempar di ruang lapang.'],
['pesawat','','Gaya Angkat','Gaya apa yang menahan pesawat kertas jatuh cepat?',['Gaya angkat sayap','Gaya magnet'],'Jarak luncur ≈ tinggi × (L/D)','Empat gaya bekerja: angkat, berat, dorong, hambat. Sayap membelokkan udara ke bawah.','L/D = 5 dari tinggi 2 m → meluncur ±10 m.','Jangan arahkan ke wajah.'],
['payung','','Gaya Hambat','Angin 2× lebih cepat, gaya pada payung jadi?',['4×','2×'],'F = ½ · ρ · v² · Cd · A','Hambatan udara sebanding dengan kuadrat kecepatan.','v = 10 m/s, A = 0,8 m², Cd = 1,3 → ±62 N.','Tutup payung saat angin kencang.'],
['buku','','Pusat Massa','Kapan tumpukan buku roboh?',['Pusat massa melewati tepi penopang','Bukunya terlalu pintar'],'geser maks: L/2, L/4, L/6 …','Tumpukan stabil selama pusat massa bagian atas masih di atas penopangnya.','Buku 30 cm paling atas boleh menjorok 15 cm.','Jangan memanjat tumpukan.']],
GEOMETRI:[
 [50,'','Lingkaran','Satu putaran roda menempuh sejauh apa?',['Sejauh kelilingnya (2πr)','Sejauh jari-jarinya'],'K = 2 × π × r','Roda menggelinding tanpa slip menempuh tepat satu keliling tiap putaran penuh. π ≈ 3,14.','r = 10 cm → sekali putar ±63 cm.','Buka Lab Geometri dan gulingkan rodanya!'],
 [51,'','Segitiga','Jumlah ketiga sudut segitiga selalu…',['180°','90°'],'Σ sudut segitiga = 180°','Segitiga punya 3 sisi dan 3 sudut. Lipat ketiga sudutnya ke dalam dan ketiganya membentuk garis lurus 180°.','Sudut 50° + 60° + 70° = 180°.','Gambar segitiga di kertas, ukur pakai busur.'],
 [52,'','Persegi','Luas persegi bersisi 6 cm?',['36 cm²','24 cm²'],'L = s × s','Persegi punya 4 sisi sama panjang. Luasnya s × s, kelilingnya 4 × s.','6 × 6 = 36 cm²; keliling 24 cm.','Hitung kotak satuannya di kertas berpetak.'],
 [61,'','Sudut Siku-siku','Besar sudut siku-siku (pojok buku)?',['90°','45°'],'90° = ¼ putaran','Sudut siku-siku tepat 90°. Kurang dari itu lancip, lebih dari itu tumpul. Tanda siku kecil pada gambar menunjukkan 90°.','Pojok papan tulis = 90°.','Cari sudut siku-siku di kelas.']]};
/* Perbanyak eksperimen per jenjang jadi 50 (SD/SMP/SMA) + semua authored Geometri (12):
   entri otomatis dari kartu pelajaran (ls) adegan lab yang belum dipakai DB kurasi,
   urut authored dulu lalu GEN. Tampilan kartu sama persis dengan 4 kurasi di atasnya. */
{
 const used=new Set(Object.values(DB).flat().map(d=>find(d[0])).filter(i=>i>=0));
 const byLv={SD:[],SMP:[],SMA:[]};
 S.forEach((sc,i)=>{const lv=(sc.ls||{}).lv;if(i<50||i>61){if(!sc.end&&!used.has(i)&&byLv[lv])byLv[lv].push(i)}});
 const WRONG=['Berani itu selalu benar, tidak perlu hati-hati','Semua benda aman dipakai tanpa persiapan apa pun','Yang penting cepat, tidak perlu diamati dulu'];
 const autoEntry=idx=>{const sc=S[idx],ls=sc.ls||{},title=(sc.cap||('Eksperimen '+(idx+1))).replace(/^Eksperimen #\d+:\s*/,'').replace(/^Level \d+:\s*/,'');
  return [idx,'',title,'Apa inti pelajaran dari adegan ini?',[ls.h||title,WRONG[idx%WRONG.length]],ls.sj||'',ls.t||'',(ls.t||'').split('. ')[1]||'','Amati baik-baik di animasi, jangan ditiru di rumah.']};
 ['SD','SMP','SMA'].forEach(lv=>{byLv[lv].slice(0,50-DB[lv].length).forEach(idx=>DB[lv].push(autoEntry(idx)))});
 for(let i=50;i<=61;i++)if(!used.has(i))DB.GEOMETRI.push(autoEntry(i));
}
/* 500 game baru (games500.js): 125 per jenjang, ditempel setelah entri lama tiap jenjang.
   Bentuk entri sama persis: [scene,'',judul,pertanyaan,[benar,salah],rumus,inti,contoh,aman] + payload [9]. */
if(window.CW500&&window.CW500.length){
 window.CW500_BASE={SD:DB.SD.length,SMP:DB.SMP.length,SMA:DB.SMA.length,GEOMETRI:DB.GEOMETRI.length};
 CW500.forEach(g=>{const e=[g.scene,'',g.title,g.q,[g.a,g.w],g.sj,g.i,g.c,g.s];e[9]=g;g.menuIdx=DB[g.lv].length;DB[g.lv].push(e)});
}
// Coding: [judul, start, ikan, batu, maks blok, konsep]
const CODE=[['Urutan',[0,3],[3,3],[],6,'Komputer menjalankan perintah satu per satu, dari atas ke bawah.'],
['Algoritma',[0,3],[2,1],[[1,3],[1,2]],6,'Algoritma = langkah berurutan untuk menyelesaikan masalah. Rencanakan rute dulu.'],
['Perulangan',[0,3],[4,0],[[1,2],[2,1]],2,'for mengulang perintah. Kode lebih pendek dan mudah diperbaiki.'],
['Debugging',[0,0],[4,3],[[2,0],[1,2],[3,2],[0,2]],4,'Jika gagal, telusuri baris demi baris, cari yang salah, perbaiki, jalankan lagi.']];
const css=`#mn,#sheet{position:fixed;inset:0;z-index:30;display:none;font-family:"Baloo 2",system-ui,sans-serif;color:#3f3128}
#mn{background:linear-gradient(#bfe8ff 0 18%,#9fd98b 18%);overflow:auto;padding:calc(10px + env(safe-area-inset-top)) 12px 40px}
#mn h1{text-align:center;margin:0;font-size:30px;-webkit-text-stroke:5px #fff6dc;paint-order:stroke}
.tabs{position:sticky;top:0;display:flex;gap:8px;justify-content:center;padding:8px 0;z-index:3}
.tabs button,.btn{border:3px solid #5a3f2e;border-radius:14px;background:#fff6dc;color:#3f3128;font:800 16px "Baloo 2",system-ui;padding:6px 14px;box-shadow:0 4px 0 #5a3f2e}
.tabs .on,.btn.go{background:#ff8fa8}
.map{position:relative;max-width:420px;margin:14px auto}.map svg{position:absolute;inset:0;width:100%;height:100%}
.tile{position:absolute;width:118px;height:104px;border:4px solid #3f7d3a;border-radius:26px;background:#fff6dc;box-shadow:0 0 0 4px #b7e58f,0 8px 0 4px #3f7d3a;font:800 14px/1.15 "Baloo 2",system-ui;color:#3f3128;padding:6px}
.tile b{display:block;font-size:34px;line-height:1.3}.tile::before{content:"";position:absolute;left:-14px;top:-14px;font-size:22px}.tile::after{content:attr(data-s);position:absolute;right:-10px;top:-14px;font-size:22px}
#mcat{position:absolute;width:74px;transition:left .2s cubic-bezier(.34,1.4,.64,1),top .2s cubic-bezier(.34,1.4,.64,1);pointer-events:none;z-index:2;animation:hop .6s ease-in-out infinite}
#sheet{background:#2b211d88;place-items:end center;padding:10px}
.card{background:#fff6dc;border:4px solid #3f7d3a;box-shadow:0 0 0 4px #b7e58f;border-radius:22px;width:100%;max-width:560px;max-height:92vh;overflow:auto;padding:14px 16px;font:500 15px/1.45 system-ui}
.card h2{font:800 21px/1.2 "Baloo 2",system-ui;margin:0 0 6px}.card p{margin:6px 0}.f{background:#3f3128;color:#ffe08a;border-radius:10px;padding:8px;text-align:center;font:700 17px ui-monospace,monospace}
.row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}.row .btn{flex:1}
#meta,#prev,#next,#pp,#quizBtn{display:none!important}#home{position:fixed;left:10px;top:calc(10px + env(safe-area-inset-top));z-index:20}
.grid{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;max-width:300px;margin:6px auto;position:relative}
.grid i{aspect-ratio:1;border:2px solid #3f7d3a;border-radius:10px;background:#c9ee9f;display:grid;place-items:center;font-style:normal;font-size:28px}.grid img{position:absolute;width:18%;height:24%;object-fit:contain;transition:left .15s cubic-bezier(.34,1.4,.64,1),top .15s cubic-bezier(.34,1.4,.64,1)}
pre{background:#263238;color:#c5f7c0;border-radius:10px;padding:8px;font-size:13px;min-height:54px;margin:6px 0;white-space:pre-wrap}`;
document.head.insertAdjacentHTML('beforeend',`<style>.town{margin-top:5vh!important}#mn::after{content:"";position:fixed;left:0;right:0;bottom:0;height:160px;z-index:-1;background:url('data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22400%22%20height%3D%22160%22%3E%3Cpath%20d%3D%22M41%2060h8v30h-8z%22%20fill%3D%22%23a8603c%22%2F%3E%3Ccircle%20cx%3D%2245%22%20cy%3D%2250%22%20r%3D%2222%22%20fill%3D%22%233f8f64%22%20stroke%3D%22%233a2b45%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M346%2060h8v30h-8z%22%20fill%3D%22%23a8603c%22%2F%3E%3Ccircle%20cx%3D%22350%22%20cy%3D%2250%22%20r%3D%2222%22%20fill%3D%22%233f8f64%22%20stroke%3D%22%233a2b45%22%20stroke-width%3D%223%22%2F%3E%3Cpath%20d%3D%22M0%20112h400M0%20132h400M10%20104v36M36%20104v36M62%20104v36M88%20104v36M114%20104v36M140%20104v36M166%20104v36M192%20104v36M218%20104v36M244%20104v36M270%20104v36M296%20104v36M322%20104v36M348%20104v36M374%20104v36%22%20stroke%3D%22%235b4654%22%20stroke-width%3D%226%22%20fill%3D%22none%22%2F%3E%3C%2Fsvg%3E') center bottom repeat-x}@media(orientation:landscape){.town{margin-top:0!important}#mn::after{bottom:-30px}}</style><style>${css}</style><style>`+"\n#mn{flex-direction:column;align-items:center;overflow:hidden!important;background:#72b4cf!important;padding:10px 8px 96px!important}\n#mn h1{margin:0 56px 8px!important;flex:none;z-index:2}#mn>svg{flex:1;min-height:0;width:100%;position:relative;z-index:1}#mn>svg.land{display:none}#mn::after{display:none}.lot{cursor:pointer}\n@media(orientation:landscape){#mn{padding:6px 8px 78px!important}#mn>svg.port{display:none}#mn>svg.land{display:block}}\n.tabs{z-index:3}\n.card{background:#fff!important;border:0!important;box-shadow:0 8px 0 #0003!important;border-radius:24px!important;color:#3a2b35;font-family:Nunito,system-ui!important;text-align:center}\n.card .ic{width:84px;height:84px}.card .ic svg{width:100%;height:100%;display:block}.tabs button:nth-child(4){font-size:9.5px!important;background:#8a6cc4!important}.card h2{font:400 21px/1.3 \"Young Serif\",serif!important}.card .btn{background:#ffc933!important;color:#3a2b35!important;border:0!important;border-radius:30px!important;box-shadow:0 5px 0 #b98a14!important;font:900 15px Nunito,system-ui!important;padding:12px!important}\n.f{background:#4d3a47!important}"+`
#mn{position:fixed;inset:0;overflow-y:auto;background:linear-gradient(#72b4cf 0 150px,#8fac7c 0)!important;padding:14px 12px 110px!important;text-align:center;z-index:10}
#mn h1{display:inline-block;background:#fff!important;color:#3a2b35!important;text-shadow:none!important;-webkit-text-stroke:0!important;padding:8px 28px!important;margin:0 56px 22px!important;font-size:22px!important;border-radius:50% 50% 8px 8px/28% 28% 8px 8px;box-shadow:0 5px 0 #0003}
.town{display:grid;grid-template-columns:repeat(2,1fr);gap:22px 16px;max-width:440px;margin:auto;padding:14px;border:20px solid #4d3a47;border-radius:36px}
.lot{position:relative;background:none!important;border:0!important;box-shadow:none!important;border-radius:0!important;padding:0!important;cursor:pointer;display:flex;flex-direction:column;align-items:center;font:900 14px Nunito,system-ui;color:#3a2b35}
.roof{width:100%;height:34px;background:var(--r);clip-path:polygon(18% 0,82% 0,100% 100%,0 100%)}
.wall{width:84%;background:var(--w);padding:8px 0;box-shadow:inset -18px 0 0 #0001,0 6px 0 #b9a894}.ic{width:56px;height:56px;overflow:visible}
.lot b{background:#fff;border-radius:20px;padding:6px 10px;margin-top:12px;box-shadow:0 4px 0 #0003;min-width:88%}
.lot em{position:absolute;right:0;top:0;width:26px;height:26px;border-radius:50%;background:#45b36b;border:3px solid #fff}.lot em::after{content:"";position:absolute;left:7px;top:3px;width:5px;height:10px;border:solid #fff;border-width:0 3px 3px 0;rotate:45deg}
.tabs{position:fixed!important;top:auto!important;transform:none!important;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom,0px));display:flex;justify-content:center;gap:18px;margin:0!important}
.tabs button{width:64px;height:64px;border-radius:50%!important;border:0!important;background:#f04452!important;color:#fff!important;font:900 11px/1 Nunito!important;padding:0!important;box-shadow:0 7px 0 #0004!important}
.tabs button:nth-child(2){background:#45b36b!important}.tabs button:nth-child(3){background:#3b8fe8!important}.tabs button.on{outline:5px solid #ffc933}
body:has(#mn[style*="display: none"]) #back{display:none}
@media(orientation:landscape){#mn{padding:8px 12px 84px!important;background:linear-gradient(#72b4cf 0 90px,#8fac7c 0)!important}#mn h1{margin-bottom:12px!important;font-size:19px!important}.town{grid-template-columns:repeat(4,1fr);max-width:860px;border-width:14px;padding:10px}.roof{height:24px}.wall{padding:4px 0}.ic{width:44px;height:44px}.lot b{margin-top:8px}.tabs{bottom:12px}.tabs button{width:54px;height:54px}}.lot .zone{transition:opacity .15s}.lot:hover .zone{opacity:.15!important}.lot:focus-visible .zone{opacity:.25!important}
#mn h1{position:relative;z-index:5}
#mn .stagewrap{position:absolute;left:0;right:0;top:var(--fitTop,84px);bottom:var(--fitBot,96px);overflow:hidden}
#mn .stage{position:absolute;left:50%;top:50%;width:1366px;height:624px;transform:translate(-50%,-50%) scale(var(--s,1));overflow:hidden}
#mn .stage .bg{position:absolute;inset:0;width:100%;height:100%}
#mn .stage .bg.flip{transform:scaleX(-1)}
#mn .track{position:absolute;left:0;top:0;width:4098px;height:624px;display:flex;transform:translateX(-1366px);will-change:transform}
#mn .track .page{position:relative;width:1366px;height:624px;flex:none}
#mn .rumah{position:absolute;width:420px;height:420px;pointer-events:none}
#mn .papan{position:absolute;width:auto;min-width:150px;height:46px;box-sizing:border-box;display:flex;align-items:center;gap:8px;padding:0 12px 0 4px;background:#fff;border:3px solid #5a4652;border-radius:23px;font-size:19px;font-weight:800;white-space:nowrap;pointer-events:none;font-family:Nunito,system-ui;color:#3a2b35}
#mn .papan img{width:38px;height:40px;flex:none}
#mn .papan .icw{display:block;width:38px;height:40px;overflow:hidden;flex:none;border-radius:50%}
#mn .papan .icw img{width:100%;height:100%;object-fit:cover;transform:scale(1.3)}
#mn{background:linear-gradient(#79c4e0 50%,#9cc573 50%)!important}
#mn .papan .done{position:absolute;top:-10px;right:-10px;width:26px;height:26px;border-radius:50%;background:#45b36b;border:2px solid #fff;display:grid;place-items:center;color:#fff;font-size:15px;line-height:1}
#mn .lot.slotbtn{position:absolute;background:transparent;border:0;padding:0;cursor:pointer}
#mn .lot.slotbtn:focus-visible{outline:3px dashed #fff;outline-offset:-3px}
#mn .pgbtn{position:absolute;top:272px;width:58px;height:58px;background:#ffd23f;color:#3a2b35;border:4px solid #4a3b36;border-radius:50%;font-size:34px;font-weight:900;line-height:1;cursor:pointer;clip-path:none;box-shadow:0 5px 0 #4a3b36}
#mn .pgbtn .in{display:block}
#mn .pgprev{left:118px}#mn .pgnext{right:118px}
#mn .pgbtn:disabled{opacity:.35;cursor:default}
#mn .stagewrap{touch-action:none}
#mn .cells{position:absolute;inset:0;will-change:transform}
@keyframes mnSlideR{from{transform:translateX(70px);opacity:.4}to{transform:none;opacity:1}}
@keyframes mnSlideL{from{transform:translateX(-70px);opacity:.4}to{transform:none;opacity:1}}
#mn .pglabel{position:absolute;left:50%;transform:translateX(-50%);bottom:12px;background:transparent;clip-path:none;pointer-events:none}
#mn .pglabel .in{display:block;background:#fffdf4;border:3px solid #4a3b36;border-radius:999px;margin:0;padding:5px 18px 6px;font-size:17px;font-weight:900;color:#3a2b35;white-space:nowrap;box-shadow:0 4px 0 #4a3b36}
#mn h1{background:transparent!important;clip-path:none;padding:0!important;box-shadow:none!important;border-radius:0!important}
#mn h1 .in{display:flex;align-items:center;background:#fffdf4;clip-path:none;border:4px solid #4a3b36;border-radius:999px;margin:0;padding:8px 32px 10px;color:#3a2b35;box-shadow:0 6px 0 #4a3b36}
#mn .papan{background:#fffdf4;border:4px solid #4a3b36;border-radius:22px;clip-path:none;padding:0;max-width:228px;box-shadow:0 5px 0 #4a3b36,0 8px 12px rgba(0,0,0,.16)}
#mn .papan .in{background:transparent;clip-path:none;margin:0;height:38px;min-width:0;display:flex;align-items:center;gap:8px;padding:0 14px 0 4px}
#mn .papan .pt{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mn .papan img{width:38px;height:38px;object-fit:contain}
#sheet .card{clip-path:none;border-radius:26px;border:4px solid #4a3b36;background:#fffdf4;box-shadow:0 8px 0 rgba(0,0,0,.16)}
#sheet .btn{clip-path:none;border-radius:999px!important;box-shadow:0 4px 0 #b98a14!important;filter:none}
#home{background:transparent!important;clip-path:none;border:0!important;padding:0!important;box-shadow:none!important;border-radius:0!important;filter:none}
#home .in{display:block;background:#ffd23f;color:#3a2b35;clip-path:none;border:3px solid #4a3b36;border-radius:999px;margin:0;padding:7px 20px 9px;box-shadow:0 4px 0 #4a3b36}</style>`);
const add=h=>{document.body.insertAdjacentHTML('beforeend',h);return document.body.lastElementChild};
const mn=add('<div id="mn"></div>'),sheet=add('<div id="sheet"></div>'),home=add('<button id="home" class="btn"><span class="in">Menu</span></button>');
document.querySelector('header').style.display='none';
let tab='SD',item=null,seen=false,guess=0,done={};try{done=JSON.parse(localStorage.catDone||'{}')}catch(e){}
const mark=k=>{done[k]=1;try{localStorage.catDone=JSON.stringify(done)}catch(e){}};
const open=h=>{sheet.innerHTML=`<div class="card"><div class="awan">${h}</div></div>`;sheet.style.display='grid';paused=true};
const close=()=>{sheet.style.display='none';paused=false};
const on=(q,f)=>sheet.querySelectorAll(q).forEach((b,i)=>b.onclick=()=>f(i,b));
const L='fill="none" stroke="#3a2b45" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
const P_=(d,f)=>`<path d="${d}" fill="${f}" stroke="#3a2b45" stroke-width="3" stroke-linejoin="round"/>`,C_=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#3a2b45" stroke-width="3"/>`;
const ICON={'Ubi Panas':'assets/ic_ubi.png','Balon':'assets/ic_balon.png','Es Batu':'assets/ic_es.png','Telur':'assets/ic_telur.png','Soda':'assets/ikon_soda.png','Lilin':'assets/ikon_lilin.png','Tangga':'assets/ikon_tangga.png','Sepeda':'assets/ikon_sepeda.png','Parabola':'assets/ikon_parabola.png','Gaya Angkat':'assets/ikon_gaya_angkat.png','Gaya Hambat':'assets/ikon_gaya_hambat.png','Pusat Massa':'assets/ic_buku.png','Lingkaran':'assets/ikon_lingkaran.png','Segitiga':'assets/ikon_segitiga.png','Persegi':'assets/ikon_persegi.png','Sudut Siku-siku':'assets/ikon_sudut_siku.png'};
const GEOICON={'Lingkaran':['lingkaran','#ef476f'],'Segitiga':['segitiga','#4dd0e1'],'Persegi':['persegi','#ffd23f'],'Sudut Siku-siku':['belahketupat','#45b36b']};
const icon=n=>ICON[n]?`<img class="ic" alt="" src="${ICON[n]}">`:GEOICON[n]&&window.CWSPRITES?`<span class="ic" style="display:inline-block">${CWSPRITES.svg(GEOICON[n][0],GEOICON[n][1])}</span>`:'';
const LV=['assets/ic_sd.png','assets/ic_smp.png','assets/ic_sma.png'];
const O='stroke="#3a2b45" stroke-width="3" stroke-linejoin="round"';
const q=(d,f,x=O)=>`<path d="${d}" fill="${f}" ${x}/>`,o=(x,y,r,f,x2=O)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${x2}/>`;
/* Semua pohon: sprite PNG assets/tree_*.png (make_trees.py + psdwrite.py). */
const TV=['bulat','apel','bulat','tinggi','sakura','autumn','bulat','palma'];
const tree=(x,y,k=1)=>`<image href="assets/tree_${TV[Math.abs(Math.round(x)*31+Math.round(y)*17)%TV.length]}.png" x="${x-54*k}" y="${y-64*k}" width="${108*k}" height="${108*k}"/>`;
const sepeda=(x,y,s=1)=>`<image href="assets/sepeda.png" x="${x-55*s}" y="${y-101*s}" width="${110*s}" height="${110*s}"/>`;
const win=(x,y)=>q(`M${x} ${y+28}v-18q12-18 24 0v18z`,'#7fd0e8')+q(`M${x+12} ${y}v28M${x} ${y+17}h24`,'none')+q(`M${x-3} ${y+28}h30v6h-30z`,'#fff1cf');
const bush=(x,y)=>q(`M${x-20} ${y}q-6-17 11-16 8-17 21-3 17-2 11 19z`,'#4f9d5d')+o(x-7,y-9,3,'#ff8fab','')+o(x+8,y-11,3,'#ffe066','');
const tiles=c=>[-22,-6].map((y,i)=>q(`M${-36-i*18} ${y}`+'q9 9 18 0t18 0 18 0 18 0'+(i?' 18 0 18 0':''),'none',`stroke="${c}" stroke-width="3"`)).join('');
const TOP=[q('M32-40v-34h18v48','#c9705a')+q('M-80 8L-42-52H42L80 8z','#ef6a5b')+tiles('#b8433d'),
q('M-80 8L0-70 80 8z','#4b93d1')+tiles('#2d679f')+q('M0-70v-22l22 7-22 8','#ffc933'),
q('M-70 8q0-68 70-68t70 68z','#8a6cc4')+q('M-40-4q4-36 34-44','none','stroke="#c9b3ee" stroke-width="7" fill="none" stroke-linecap="round"')+o(0,-66,8,'#ffc933'),
q('M-72 8v-38l36-24v24l36-24v24l36-24v24l36-24v62z','#f2a63b')];
const WALL=[['#ffe3a3','#eec56f'],['#f6b07a','#dd8f5f'],['#e3d0f5','#c2a7e0'],['#a9ddd0','#80c0b0']];
/* Menu pelajaran: satu .stage tetap 1366x624 di-scale var(--s) berisi BG assets/bg_pelajaran.png,
   rumah isometric assets/rumah_*.png, dan papan ikon+judul tiap pelajaran (posisi slot di stage).
   Judul, tombol Peta (#home), dan tombol jenjang (.tabs fixed) tetap di luar stage. */
/* Semua jenjang dan pelajaran terbuka penuh: tanpa kunci uji coba, tanpa mode demo. */
const SW=1366,SH=624; /* landscape lock: stage selalu 1366x624, portrait ditahan overlay rotasi */
const fit=()=>{const root=document.documentElement,h1=document.querySelector('#mn h1'),tb=document.querySelector('#mn .tabs');
 let top=84,bot=96;
 if(h1&&mn.style.display!=='none'){const r=h1.getBoundingClientRect();if(r.height>0)top=Math.ceil(r.bottom+12)}
 if(tb&&mn.style.display!=='none'){const r=tb.getBoundingClientRect();if(r.height>0)bot=Math.ceil(innerHeight-r.top+12)}
 top=Math.max(54,Math.min(top,Math.round(innerHeight*.26)));bot=Math.max(62,Math.min(bot,Math.round(innerHeight*.3)));
 /* Laptop/desktop landscape: peta mengisi SELURUH layar (fullscreen). Logo & tab jenjang
    ditumpuk di atas peta, jadi tidak ada bingkai hijau kosong di sekeliling peta. */
 const full=innerWidth>innerHeight&&innerWidth>=900&&innerHeight>=560;
 if(full){top=0;bot=0}
 document.body.classList.toggle('cwfull',full);
 const availH=Math.max(150,innerHeight-top-bot),s=Math.min(innerWidth/SW,availH/SH);
 root.style.setProperty('--s',s);root.style.setProperty('--fitTop',top+'px');root.style.setProperty('--fitBot',bot+'px')};
/* Kecilkan font label sampai teks muat penuh: tidak ada teks terpotong / keluar kotak. */
function fitLabels(){
 document.querySelectorAll('#mn .papan .pt, #mn .mobile-exp small').forEach(el=>{
  const cs=getComputedStyle(el);if(!el.dataset.fs)el.dataset.fs=parseFloat(cs.fontSize)||19;
  let fs=+el.dataset.fs;el.style.fontSize=fs+'px';
  let n=0;while((el.scrollWidth>el.clientWidth+1||el.scrollHeight>el.clientHeight+1)&&fs>8&&n++<80){fs-=.5;el.style.fontSize=fs+'px'}
 });
}
addEventListener('resize',()=>{fit();fitLabels()});addEventListener('orientationchange',()=>setTimeout(()=>{fit();fitLabels()},80));addEventListener('load',()=>{fit();fitLabels()});if(window.visualViewport)visualViewport.addEventListener('resize',()=>{fit();fitLabels()});if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fitLabels());fit();
const POS_T=[[51,46,165,398],[341,106,455,458],[631,36,745,388],[921,101,1035,453]];
const HOUSE_F=['rumah_sd','rumah_smp','rumah_sma','rumah_geometri'];
let pg=0,slideDir=0;
const SHORTMAP=[['jamur liar','Jamur Liar'],['sikat gigi','Sikat Gigi'],['tahan napas','Tahan Napas'],['napas','Tahan Napas'],['jungkat','Jungkat-jungkit'],['es krim','Es Krim'],['telepon kaleng','Telepon Kaleng'],['jam pasir','Jam Pasir'],['layang','Layang-layang'],['busa sabun','Busa Sabun'],['karet gelang','Karet Gelang'],['kincir','Kincir Angin'],['ember','Ember Air'],['kipas','Kipas Angin'],['senter','Senter'],['teropong','Teropong'],['pelampung','Pelampung'],['confetti','Meriam Confetti'],['meriam','Meriam Confetti'],['chairlift','Chairlift'],['bianglala','Bianglala'],['timbangan','Timbangan'],['gajah','Gajah'],['ayunan','Ayunan'],['skateboard','Skateboard'],['sepeda','Sepeda'],['peluit','Peluit'],['sapu','Sapu'],['gasing','Gasing'],['yoyo','Yoyo'],['prisma','Prisma'],['payung','Payung'],['weker','Weker'],['spons','Spons'],['sepatu','Sepatu'],['gelas','Gelas'],['kunci','Kunci'],['tali','Tali'],['buku','Menara Buku'],['es batu','Es Batu'],['balon','Balon'],['jamur','Jamur Liar'],['magnet','Magnet'],['sabun','Busa Sabun'],['ubi','Ubi Panas'],['tangga','Tangga'],['helm','Helm'],['kaca pembesar','Kaca Pembesar'],['lup','Kaca Pembesar'],['roket','Roket'],['bola','Bola'],['cermin','Cermin'],['termometer','Termometer'],['penggaris','Penggaris'],['baterai','Baterai']];
const shortTitle=t=>{const low=t.toLowerCase(),hit=SHORTMAP.find(([k])=>low.includes(k));if(hit)return hit[1];
 const ROOTS={memakan:'Makan',menyikat:'Sikat',memutar:'Putar',menyapu:'Sapu',menatap:'Tatap',melompat:'Lompat',membawa:'Bawa',meniup:'Tiup',melempar:'Lempar',menarik:'Tarik',memeras:'Peras',mengangkat:'Angkat',meminum:'Minum',memakai:'Pakai',membakar:'Bakar',mengocok:'Kocok',berlomba:'Lomba',berlari:'Lari',berdiri:'Berdiri',nekat:'Nekat',memegang:'Pegang'};
 let s=t.trim();const w0=s.split(/\s+/)[0].toLowerCase();if(ROOTS[w0])s=ROOTS[w0]+s.slice(w0.length);
 s=s.replace(/\s+(di|ke|dari|pada|sambil|terlalu|yang|saat|ketika|dekat|tanpa|dengan)\b.*$/i,'');
 const w=s.split(/\s+/);if(w.length>3)s=w.slice(0,3).join(' ');
 if(s.length>20)s=s.slice(0,20).replace(/\s+\S*$/,'')+'…';
 return s.charAt(0).toUpperCase()+s.slice(1)};
const house=(d,gi,slot)=>{const HS=420;const [rx,ry,px,py]=POS_T[slot],L=Math.min(rx,px),T=Math.min(ry,py),R=Math.max(rx+HS,px+170),B=Math.max(ry+HS,py+46);
 const title=shortTitle(d[2]),fs=title.length>12?15:19,ic=ICON[d[2]];
 const imgHtml=ic?(ic.includes('ikon_')?'<span class="icw"><img src="'+ic+'" alt=""></span>':'<img src="'+ic+'" alt="">'):'';
 return `<img class="rumah" src="assets/${HOUSE_F[slot]}.png" alt="" style="left:${rx}px;top:${ry}px"><button class="lot slotbtn" data-i="${gi}" aria-label="${d[2]}" style="left:${L}px;top:${T}px;width:${R-L}px;height:${B-T}px"></button><div class="papan" style="left:${px}px;top:${py}px;font-size:${fs}px"><span class="in">${imgHtml}<span class="pt">${title}</span></span>${(done[tab+d[0]]||(d[9]&&done[tab+'g500-'+d[9].id]))?'<span class="done">✓</span>':''}</div>`};
function scene(){
 const all=list_(),pages=Math.max(1,Math.ceil(all.length/4));if(pg>=pages)pg=pages-1;
 if(innerWidth<=720||(innerHeight>innerWidth&&innerWidth<=900)){
  const items=all.slice(pg*4,pg*4+4).map((d,j)=>{const ic=ICON[d[2]],title=(window.CWT||((x)=>x))(shortTitle(d[2]));return `<button class="mobile-exp" data-i="${pg*4+j}">${ic?`<span class="mobile-exp-icon"><img src="${ic}" alt=""></span>`:''}<span class="mobile-exp-title">${title}</span><small>${(window.CWT||((x)=>x))('Eksperimen')} ${pg*4+j+1}</small></button>`}).join('');
  const pager=all.length>4?`<button class="pgbtn pgprev" aria-label="Halaman sebelumnya"${pg==0?' disabled':''}><span class="in">‹</span></button><button class="pgbtn pgnext" aria-label="Halaman berikutnya"${pg==pages-1?' disabled':''}><span class="in">›</span></button><div class="pglabel"><span class="in">${pg+1} / ${pages}</span></div>`:'';
  return `<div class="stagewrap mobile-stagewrap"><div class="stage mobile-stage"><div class="mobile-list">${items}</div>${pager}</div></div>`;
 }
 const cellsOf=p=>all.slice(p*4,p*4+4).map((d,j)=>house(d,p*4+j,j)).join('');const pageOf=(p,f)=>`<div class="page"><img class="bg${f?' flip':''}" src="assets/bg_pelajaran.png" alt=""><div class="cells">${cellsOf(p)}</div></div>`;
 const pager=all.length>4?`<button class="pgbtn pgprev" aria-label="Halaman sebelumnya"${pg==0?' disabled':''}><span class="in">‹</span></button><button class="pgbtn pgnext" aria-label="Halaman berikutnya"${pg==pages-1?' disabled':''}><span class="in">›</span></button><div class="pglabel"><span class="in">${pg+1} / ${pages}</span></div>`:'';
 return `<div class="stagewrap"><div class="stage"><div class="track">${pageOf(Math.max(0,pg-1),1)}${pageOf(pg)}${pageOf(Math.min(pages-1,pg+1),1)}</div>${pager}</div></div>`;
}
const list_=()=>DB[tab];
function codingMenu(){mn.style.display='none';if(window.CWOpenEditor)CWOpenEditor()}
function menu(){close();window.CW500_ACTIVE=null;paused=true;mn.style.display='flex';home.style.display='none';
 const tr=window.CWT||((x)=>x), labels={SD:'SD',SMP:'SMP',SMA:'High school',GEOMETRI:'Geometry',CODING:'Coding'};
 mn.innerHTML=`<h1><span class="logo" role="img" aria-label="EduCatch"><img class="lc" src="assets/icon_cat.png" alt=""><span><img src="assets/logo_0.png" alt="" style="--i:0"><img src="assets/logo_1.png" alt="" style="--i:1"><img src="assets/logo_2.png" alt="" style="--i:2"><img src="assets/logo_3.png" alt="" style="--i:3"><img src="assets/logo_4.png" alt="" style="--i:4"><img src="assets/logo_5.png" alt="" style="--i:5"><img src="assets/logo_6.png" alt="" style="--i:6"><img src="assets/logo_7.png" alt="" style="--i:7"></span></span></h1>${scene()}<div class="tabs">${[['SD',LV[0]],['SMP',LV[1]],['SMA',LV[2]],['GEOMETRI',''],['CODING','']].map(([t,src])=>`<button class="${t==tab?'on':''}" data-tab="${t}">${src?`<img src="${src}" alt="" width="32" height="32">`:`<span style="display:block;width:24px;height:24px;margin:auto">${window.CWSPRITES?CWSPRITES.svg('segienam','#ffffff',false):''}</span>`}<br>${tr(labels[t])}</button>`).join('')}</div>`;
 mn.querySelector('h1').insertAdjacentHTML('afterend',`<div class="exp-count" aria-label="${tr('Jumlah eksperimen')}">${DB[tab].length} ${tr('eksperimen')}</div>`);
 fit();requestAnimationFrame(()=>{fit();fitLabels()});fitLabels();
 mn.querySelectorAll('.tabs button').forEach((b,i)=>b.onclick=()=>{const nm=b.dataset.tab||['SD','SMP','SMA','GEOMETRI','CODING'][i];if(nm=='CODING'){ACT.play('tap');codingMenu();return}tab=nm;pg=0;ACT.play('tap');menu()});
 mn.querySelectorAll('.lot').forEach(b=>b.onclick=()=>{const gi=+b.dataset.i;ACT.play('meow');start(gi)});
 const sw=mn.querySelector('.stagewrap'),track=mn.querySelector('.track'),stageEl=mn.querySelector('.stage'),pages=Math.max(1,Math.ceil(DB[tab].length/4));
  mn.querySelectorAll('.mobile-exp').forEach(b=>b.onclick=()=>{ACT.play('meow');start(+b.dataset.i)});
 const pp=mn.querySelector('.pgprev'),pn=mn.querySelector('.pgnext');
 [pp,pn].forEach(b=>b&&b.addEventListener('pointerdown',e=>e.stopPropagation()));
 if(pp)pp.onclick=()=>{if(pg>0){pg--;ACT.play('tap');menu()}};
 if(pn)pn.onclick=()=>{if(pg<pages-1){pg++;ACT.play('tap');menu()}};
 if(sw&&track){let dx0=null,swiped=0,scale=1;
  const setX=v=>{track.style.transform=`translateX(${v}px)`};
  sw.addEventListener('pointerdown',e=>{dx0=e.clientX;track.style.transition='none';scale=stageEl.getBoundingClientRect().width/SW||1});
  sw.addEventListener('pointermove',e=>{if(dx0===null)return;let dx=(e.clientX-dx0)/scale;if((pg==0&&dx>0)||(pg==pages-1&&dx<0))dx*=.35;setX(-SW+dx)});
  const swEnd=e=>{if(dx0===null)return;const dx=(e.clientX-dx0)/scale;dx0=null;track.style.transition='transform .28s ease';
   const toNext=dx<-50&&pg<pages-1,toPrev=dx>50&&pg>0;
   if(toNext||toPrev){swiped=Date.now();setX(toNext?-2*SW:0);ACT.play('tap');setTimeout(()=>{pg+=toNext?1:-1;menu()},150)}
   else setX(-SW)};
  sw.addEventListener('pointerup',swEnd);sw.addEventListener('pointercancel',()=>{if(dx0===null)return;dx0=null;track.style.transition='transform .25s ease';setX(-SW)});
  mn.addEventListener('click',e=>{if(Date.now()-swiped<450){e.preventDefault();e.stopPropagation()}},true);}}
function start(i){window.CWKUNCI=((DB[tab]||[])[i]||[])[2];mn.style.display='none';home.style.display='block';if(tab=='CODING')return coding(i);
 item=DB[tab][i];seen=false;guess=0;window.CWMENU_POS={tab,idx:i};window.CW500_ACTIVE=(item[9]&&item[9].menuIdx===i&&item[9].lv===tab)?item[9]:null;show(find(item[0]));if(window.CWGameReveal)window.CWGameReveal()}
const ARTI={
'Ubi Panas':['meniup ubi sampai hangat.','Bagian dalam ubi lama dinginnya, jadi belah dan tiup dulu sebelum digigit.'],
'Balon':['meniup balon sampai besar.','Makin banyak udara masuk, karetnya makin meregang. Kalau kepenuhan, pecah.'],
'Es Batu':['menghangatkan es sampai cair.','Panas dari tangan mengubah es jadi air. Selama mencair, suhunya tetap 0 °C.'],
'Telur':['melempar telur ke tembok.','Benturan kena di satu titik kecil, jadi cangkangnya gampang retak.'],
'Soda':['mengocok soda lalu membukanya.','Gas di dalam soda berebut keluar. Habis terkocok, diamkan dulu.'],
'Lilin':['memadamkan api lilin.','Api butuh bahan bakar, udara, dan panas. Hilang satu saja, api mati.'],
'Tangga':['memanjat tangga sampai goyang.','Kalau badan terlalu miring ke samping, tangga ikut terguling.'],
'Sepeda':['bersepeda pakai helm.','Saat jatuh, helm meredam benturan supaya kepala lebih aman.'],
'Parabola':['melempar bola dengan sudut berbeda.','Sudut 45° bikin lemparan paling jauh.'],
'Gaya Angkat':['menerbangkan pesawat kertas.','Sayap mendorong udara ke bawah, lalu udara menahan pesawat.'],
'Gaya Hambat':['menahan payung melawan angin.','Angin 2 kali lebih cepat mendorong 4 kali lebih kuat.'],
'Pusat Massa':['menumpuk buku sampai miring.','Kalau bagian tengah berat tumpukan lewat dari tepi, tumpukan jatuh.']};
Object.assign(ARTI,{
'Lingkaran':['memutar roda satu kali.','Sekali putar, roda maju sepanjang garis tepinya (keliling).'],
'Segitiga':['mengamati tiga sudut segitiga.','Kalau tiga sudutnya disatukan, jadinya garis lurus: 180°.'],
'Persegi':['menghitung isi persegi.','Sisi 6 cm berarti ada 6 baris berisi 6 kotak, jadi 36 kotak.'],
'Sudut Siku-siku':['mencari sudut pojok.','Pojok buku itu siku-siku, besarnya 90°.']});
const isi=d=>ARTI[d[2]]?`<p><b>Tadi kamu</b> ${ARTI[d[2]][0]}</p><p><b>Artinya:</b> ${ARTI[d[2]][1]}</p>`:`<p>${d[6]}</p>`;
function lesson(){const d=item;mark(tab+(d[9]?'g500-'+d[9].id:d[0]));const i=DB[tab].indexOf(d),n=guess?2:3;
 sheet.innerHTML=`<div class="card"><div class="ehasil"><button class="t x" aria-label="Ke peta"></button>
 <div class="bintang">${[0,1,2].map(k=>`<i class="${k<n?'isi':''}" style="--d:${.25+k*.22}s"></i>`).join('')}</div>
 <p class="nilai">${guess?'Jawaban yang benar':'Kamu benar'}: ${d[4][0]}</p><div class="isiteks">${isi(d)}<p class="lagi" hidden>${ARTI[d[2]]?d[6]+' ':''}<span class="rumus">${d[5]}</span><br>Contoh: ${d[7]} ${d[8]}</p></div>
 <div class="aksi"><button class="t biru">Ulang</button><button class="t merah">Lanjut!</button><button class="tanya">Contoh</button></div></div></div>`;
 sheet.style.display='grid';paused=true;
 for(let k=0;k<n;k++)setTimeout(()=>ACT.play(k==2?'bell':'boing'),250+k*220);
 sheet.querySelector('.tanya').onclick=e=>{ACT.play('tap');sheet.querySelector('.lagi').hidden=false;e.target.style.visibility='hidden'};
 sheet.querySelectorAll('.t').forEach(el=>el.onclick=()=>{ACT.play('tap');if(el.classList.contains('x'))menu();else if(el.textContent.includes('Ulang'))start(i);else if(el.textContent.includes('Lanjut'))start((i+1)%DB[tab].length);else menu()})}
function coding(n){const[name,a,goal,rocks,max,idea]=CODE[n];let prog=[],busy=false,x=a[0],y=a[1];
 const D={kanan:['',1,0],atas:['',0,-1],bawah:['',0,1],kiri:['',-1,0]};
 open(`<h2>${n+1}. ${name} <small>maks ${max} blok</small></h2><div class="grid">${Array.from({length:20},(_,i)=>{const c=i%5,r=i/5|0;return`<i>${c==goal[0]&&r==goal[1]?'':rocks.some(q=>q[0]==c&&q[1]==r)?'':''}</i>`}).join('')}<img src="assets/Cat_09_Walk.png"></div><pre></pre>
 <div class="row">${Object.values(D).map(d=>`<button class="btn k">${d[0]}</button>`).join('')}<button class="btn k">+1</button></div><div class="row"><button class="btn k">⌫ Hapus</button><button class="btn go k">Jalankan</button><button class="btn k"></button></div>`);
 const g=sheet.querySelector('.grid'),cat=g.querySelector('img'),pre=sheet.querySelector('pre');
 const put=()=>{cat.style.left=x*20+1+'%';cat.style.top=y*25+'%'};put();
 const code=(hl)=>pre.innerHTML=prog.length?prog.map((p,i)=>(i===hl?'':'  ')+(p.n>1?`for i in range(${p.n}):\n      kucing.${p.d}()`:`kucing.${p.d}()`)).join('\n'):'# susun perintah di bawah';code();
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 on('.k',async k=>{if(k==7)return menu();if(busy)return;ACT.play('tap');const last=prog[prog.length-1];
  if(k<4){if(prog.length<max)prog.push({d:Object.keys(D)[k],n:1})}else if(k==4){if(last)last.n=last.n%5+1}else if(k==5)prog.pop();
  if(k!=6)return code();
  busy=true;x=a[0];y=a[1];put();cat.src='assets/Cat_05_Run_Right.png';let bad=false;
  for(let i=0;i<prog.length&&!bad;i++){code(i);for(let j=0;j<prog[i].n;j++){const[,dx,dy]=D[prog[i].d];const nx=x+dx,ny=y+dy;
    if(nx<0||ny<0||nx>4||ny>3||rocks.some(q=>q[0]==nx&&q[1]==ny)){bad=true;ACT.play('bonk');cat.animate([{rotate:'-25deg'},{rotate:'25deg'},{rotate:'0deg'}],400);break}
    x=nx;y=ny;put();ACT.play('boing');await wait(420)}}
  busy=false;if(!pre.isConnected)return;
  if(!bad&&x==goal[0]&&y==goal[1]){cat.src='assets/Cat_08_Jump_Cheer.png';ACT.play('yay');mark('c'+n);pre.insertAdjacentHTML('afterend',`<p><b>Berhasil!</b> ${idea}</p><button class="btn go nx">Lanjut </button>`);sheet.querySelector('.nx').onclick=()=>n<3?coding(n+1):menu()}
  else{cat.src='assets/Cat_09_Walk.png';pre.textContent+='\n# belum sampai ikan, perbaiki (debug)'}})}
home.onclick=menu;
/* Ketukan saat mini-game selesai -> buka kartu pelajaran (bukan lompat adegan),
   jadi jalur "demo -> pelajaran -> lanjut" selalu ketemu. */
window.CWShowLesson=()=>{if(!seen&&item&&ACT.s&&ACT.s.p=='done'){seen=true;lesson();return true}return false};
setInterval(()=>{if(!seen&&item&&mn.style.display=='none'&&ACT.s&&ACT.s.p=='done'&&ACT.s.t>1.5){seen=true;lesson()}},100);
menu();
})();
const h=window.TAB||location.hash.slice(1);if(h){const b=()=>{document.querySelectorAll('.tabs button').forEach(x=>x.textContent.includes(h)&&x.click())};addEventListener('load',b)}

/* Gaya teks in-game: tanpa kotak, hanya huruf bergaris tepi krem (seperti persen di game). */
{const st=document.createElement('style'),S='html body #sheet#sheet',M='html body #mn#mn';
st.textContent=`
${S}{background:transparent!important;place-items:start center!important;overflow:auto}
${S} *,${M} button,${M} button *{background:transparent!important;border:0!important;box-shadow:none!important;border-radius:0!important}
${S} *,${M} button,${M} button *{color:#3a2b35!important;font-family:"Baloo 2",system-ui,sans-serif!important;font-weight:800!important;-webkit-text-stroke:5px #fff4d6;paint-order:stroke fill;text-shadow:none!important}
${S} .card{width:min(680px,100%);text-align:center;padding:4px!important;max-height:none!important}
${S} p{font-size:17px;line-height:1.3;margin:5px 0!important}
${S} h2{font-size:25px;margin:4px 0!important}
${S} .f,${S} .f *{color:#b5480a!important;font-size:24px!important}
${S} .btn{font-size:23px!important;color:#111111!important;padding:6px 14px!important}
${S} .row{justify-content:center;gap:12px;flex-wrap:wrap}
${S} .btn:hover,${S} .btn:focus-visible,${M} button:focus-visible{text-decoration:underline;text-underline-offset:6px}`;
document.head.append(st)}

/* Balon awan: semua teks layar jadi dialog kucing. */
{const C=[];for(let x=60;x<=540;x+=80)C.push([x,55,50],[x,345,50]);for(let y=130;y<=270;y+=70)C.push([50,y,48],[550,y,48]);
const g=(a)=>C.map(([x,y,r])=>`<circle cx='${x}' cy='${y}' r='${r}' ${a}/>`).join('')+`<rect x='50' y='55' width='500' height='290' ${a}/>`;
const u=`data:image/svg+xml,`+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='-8 -8 616 416' preserveAspectRatio='none'><g stroke='#5a4652' stroke-width='10' fill='#fffaf0'>${g('')}</g><g fill='#fffaf0'>${g('')}</g></svg>`);
const st=document.createElement('style'),S='html body #sheet#sheet';
st.textContent=`${S}{background:transparent!important;backdrop-filter:none!important}
${S} .card{position:fixed;inset:0;width:auto;max-width:none!important;animation:none!important;transform:none!important;cursor:pointer}
${S} .card>.awan{position:absolute;width:min(440px,94vw);padding:16px 20px!important;background:#fffaf0!important;border:4px solid #5a4652!important;border-radius:28px!important;box-sizing:border-box;animation:pop .14s cubic-bezier(.34,1.56,.64,1)}
${S} .awan *{-webkit-text-stroke:0;animation:none!important}
${S} .awan::after{content:"";position:absolute;left:var(--t,50%);bottom:-13px;width:18px;height:18px;rotate:45deg;background:#fffaf0!important;border:solid #5a4652!important;border-width:0 4px 4px 0!important}
${S} .awan.bawah::after{bottom:auto;top:-13px;border-width:4px 0 0 4px!important}
${S} .awan .row{display:flex;flex-direction:column;gap:6px;margin-top:8px}
${S} .awan .row .btn{width:100%;font-size:19px!important;line-height:1.25;white-space:normal;padding:6px!important;margin:0!important;border-top:2px dashed #5a465255!important}
${S} .grid i{border:2px solid #5a465255!important;border-radius:8px!important}
${S} .card>.awan{width:min(340px,94vw)!important;min-height:210px;padding:86px 34px 22px!important;background:url(assets/popup_kucing.png) center/110% 110% no-repeat!important;border:0!important;border-radius:0!important;box-shadow:none!important;display:flex;flex-direction:column;justify-content:center}
${S} .card>.awan::before{display:none!important}
${S} .card>.awan::after{content:attr(data-judul);position:absolute;left:50%;transform:translateX(-50%);top:-22px;right:auto;bottom:auto;width:auto;height:auto;rotate:none;padding:0!important;background:none!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:#2f7a1e!important;font:900 20px "Baloo 2",system-ui;text-transform:uppercase;-webkit-text-stroke:5px #fffaf0;paint-order:stroke fill;text-shadow:none;white-space:nowrap}
${S} .awan *{color:#4a3b36!important;text-shadow:0 1px 0 #fff8e6!important}
${S} .awan h2,${S} .awan p{font-size:18px!important;text-align:left}
${S} .awan h2 .ic{width:40px!important;height:40px!important;vertical-align:middle}
${S} .awan .f{text-align:left;font-size:23px!important}
${S} .awan .row .btn{width:auto!important;align-self:center;max-width:100%;background:none!important;color:#8a4b00!important;text-shadow:0 1px 0 #fff8e6!important;border:0!important;border-radius:0!important;box-shadow:none!important;filter:none!important;font-size:17px!important;margin:8px 4px 0!important;padding:6px 14px!important;cursor:pointer}
${S} .awan .row .btn::before,${S} .awan .row .btn::after{display:none!important}
${S} .card>.awan{width:min(300px,92vw);min-height:180px;padding:72px 28px 16px!important}
${S} .card>.awan::before{display:none!important}
${S} .awan h2,${S} .awan p{font-size:15.5px!important;min-height:50px;margin:0!important}
${S} .awan .f{font-size:19px!important}
${S} .awan .row .btn{font-size:15.5px!important;padding:5px 12px!important;margin-top:5px!important}
${S} .awan .row .skipdemo{font-size:14px!important;color:#7a6a58!important;margin-top:16px!important;padding:6px 10px!important}
@keyframes pop{from{scale:.6;opacity:0}}`;
	document.head.append(st)}

	/* Lesson card: modal center, compact, tanpa scroll untuk isi singkat. */
	{const st=document.createElement('style');st.textContent=`
	 html body #sheet#sheet{place-items:center!important;padding:12px!important;overflow:hidden!important}
	 html body #sheet#sheet .card{position:fixed!important;inset:0!important;width:100vw!important;height:100dvh!important;max-width:none!important;max-height:none!important;padding:0!important;display:block!important;overflow:hidden!important;pointer-events:none!important}
	 html body #sheet#sheet .card>.awan{position:absolute!important;left:50%!important;top:50%!important;transform:translate(-50%,-50%)!important;width:min(680px,96vw)!important;min-height:0!important;height:auto!important;max-height:none!important;overflow:visible!important;padding:clamp(52px,12vh,76px) clamp(20px,6vw,42px) 24px!important;background-size:100% 100%!important;box-sizing:border-box!important;pointer-events:auto!important}
	 html body #sheet#sheet .awan h2,html body #sheet#sheet .awan p{font-size:clamp(13px,2.1vw,16px)!important;line-height:1.18!important;min-height:0!important;margin:2px 0!important;text-align:center!important}
	 html body #sheet#sheet .awan .f{font-size:clamp(15px,2.4vw,19px)!important;line-height:1.15!important;margin:3px 0!important}
	 html body #sheet#sheet .awan .row{gap:4px!important;margin-top:5px!important;flex-direction:row!important;justify-content:center!important;flex-wrap:nowrap!important}
	 html body #sheet#sheet .awan .row .btn{font-size:clamp(14px,2.4vw,17px)!important;padding:4px 10px!important;margin:0!important;white-space:nowrap!important}
	 @media(max-height:520px){html body #sheet#sheet .card>.awan{padding-top:48px!important;padding-bottom:16px!important}html body #sheet#sheet .awan h2,html body #sheet#sheet .awan p{font-size:14px!important;line-height:1.15!important}}
	 `;document.head.append(st)}

	/* Dialog ala game: satu kalimat per ketukan, diketik, selalu center viewport. */
	{let timer;const rePlace=()=>{const a=document.querySelector('#sheet .awan');if(!a||!a.dataset.ok)return;const w=a.offsetWidth,h=a.offsetHeight;if(!w)return;a.style.left='50%';a.style.top='50%';a.style.transform='translate(-50%,-50%)'};addEventListener('resize',rePlace);addEventListener('orientationchange',()=>setTimeout(rePlace,120));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(rePlace);addEventListener('load',rePlace);
new MutationObserver(()=>{const card=sheet.querySelector('.card'),aw=card&&card.querySelector('.awan');if(!aw||aw.dataset.ok)return;aw.dataset.ok=1;clearInterval(timer);
 const row=aw.querySelector('.row');
 const h=aw.querySelector('h2');if(h){const t=h.textContent.trim();if(t.startsWith('Tebak dulu:')){aw.dataset.judul='Tebak dulu';h.textContent=t.slice(11).trim()}else{aw.dataset.judul=t;h.remove()}}
 const lines=aw.querySelector('.grid')?[]:[...aw.children].filter(e=>e.matches('h2,p,.f')).flatMap(e=>{const t=e.matches('p')&&e.textContent.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g);if(!t||e.textContent.length<90)return[e];const out=t.map(x=>{const n=document.createElement('p');n.textContent=x.trim();e.before(n);return n});e.remove();return out});let i=0,full='';
	 const place=()=>{const c=window.CATPOS||{x:innerWidth/2,top:innerHeight*.5},w=aw.offsetWidth,h=aw.offsetHeight,l=Math.max(6,Math.min(innerWidth-w-6,c.x-w/2));
	  aw.style.left='50%';aw.style.top='50%';aw.style.transform='translate(-50%,-50%)';aw.style.setProperty('--t',Math.max(30,Math.min(w-46,c.x-l-9))+'px')};
 const show=()=>{lines.forEach((e,k)=>e.style.display=k==i?'':'none');const e=lines[i];full=e.textContent.trim();let n=0;e.textContent='';if(row)row.style.display='none';
  clearInterval(timer);timer=setInterval(()=>{e.textContent=full.slice(0,++n);place();if(n>=full.length)done()},24)};
 const done=()=>{clearInterval(timer);timer=0;lines[i].textContent=full;if(row&&i==lines.length-1)row.style.display='';place()};
 card.addEventListener('click',e=>{if(e.target.closest('button')||!lines.length)return;if(timer)done();else if(i<lines.length-1){i++;show()}});
 lines.length?show():place()}).observe(sheet,{childList:true})}


/* Popup hit targets + brief ocean-blue reveal when entering a selected game. */
(()=>{
 const st=document.createElement('style');
 st.textContent=`
 html body #sheet#sheet .card>.ehasil{pointer-events:auto!important;position:relative!important;width:min(620px,96vw,calc(92dvh * 1.231))!important;max-width:none!important;height:auto!important;min-height:0!important;max-height:none!important;aspect-ratio:auto!important;overflow:visible!important;box-sizing:border-box!important;padding:clamp(74px,12vh,104px) clamp(22px,9%,64px) 28px!important;background-size:100% 100%!important}
 html body #sheet#sheet#sheet#sheet .ehasil .isiteks{width:100%!important;max-height:none!important;min-height:0!important;height:auto!important;overflow:visible!important;overflow-y:visible!important;scrollbar-width:none!important}
 html body #sheet#sheet#sheet#sheet .ehasil .isiteks::-webkit-scrollbar{display:none!important}
 html body #sheet#sheet#sheet#sheet .ehasil .x{pointer-events:auto!important;z-index:30!important;right:13%!important;top:3%!important;width:clamp(34px,5vw,44px)!important;height:clamp(34px,5vw,44px)!important;display:grid!important;place-items:center!important;padding:0!important;border-radius:50%!important;background:linear-gradient(180deg,#51d5ff,#168ec9)!important;border:3px solid #fff7df!important;box-shadow:0 4px 0 #0872a8!important;color:#fff!important;-webkit-text-stroke:0!important;font:900 25px/1 system-ui!important;text-shadow:0 1px 2px #07547c!important;cursor:pointer!important;touch-action:manipulation!important}
 #gameReveal{position:fixed;inset:0;z-index:9998;display:none;overflow:hidden;pointer-events:none;background:#0a64a0}
 #gameReveal.is-on{display:block}
 #gameReveal .reveal-bg{position:absolute;inset:-10%;background:repeating-conic-gradient(from 0deg at 50% 50%,#0a5d95 0deg 7.5deg,#0b83c1 7.5deg 15deg);clip-path:none;opacity:1;transition:opacity 1.85s ease}
 #gameReveal.is-opening .reveal-bg{opacity:.04}
 #gameReveal .reveal-bg:after{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#c9f3ff 0,#3ab4e4 13%,#0b83c1 26%,transparent 52%);opacity:.9}
 #gameReveal .reveal-cats{position:absolute;inset:0}
 #gameReveal .reveal-cat{position:absolute;width:clamp(150px,38vh,340px);height:clamp(150px,38vh,340px);object-fit:contain;clip-path:none;filter:drop-shadow(0 10px 0 #03446c88);scale:.03;opacity:0}
 #gameReveal.is-on .reveal-cat{animation:peekaboo 2s cubic-bezier(.22,.8,.25,1) both}
 #gameReveal .rc-tl{left:-1%;top:-6%;rotate:155deg}
 #gameReveal .rc-tr{right:-1%;top:-6%;rotate:205deg}
 #gameReveal .rc-bl{left:-1%;bottom:-6%;rotate:20deg}
 #gameReveal .rc-br{right:-1%;bottom:-6%;rotate:-20deg}
 @keyframes peekaboo{0%,7%{scale:.03;opacity:0}19%{scale:1;opacity:1}71%{scale:1;opacity:1}84%{scale:.66;opacity:.88}100%{scale:.03;opacity:0}}
 #gameReveal .reveal-center{position:absolute;left:50%;top:50%;translate:-50% -50%;width:clamp(86px,14vw,150px);aspect-ratio:1;border-radius:50%;display:grid;place-items:center;background:#bdefffcc;box-shadow:0 0 0 9px #d9f7ff66,0 0 58px #d5f8ff;transform:scale(.2);transition:transform .45s cubic-bezier(.2,1.6,.4,1)}
 #gameReveal .paw{position:relative;display:block;width:60%;height:60%}
 #gameReveal .paw svg{position:absolute;width:60%;height:60%;filter:drop-shadow(0 2px 0 #fff)}
 #gameReveal .paw svg:first-child{left:0;top:2%;rotate:-14deg}
 #gameReveal .paw svg:last-child{right:0;bottom:0;rotate:12deg}
 #gameReveal.is-on .reveal-center{transform:scale(1)}
 #gameReveal.is-opening .reveal-center{transform:scale(1.35);opacity:0;transition-duration:.55s}
 @media(prefers-reduced-motion:reduce){#gameReveal .reveal-bg,#gameReveal .reveal-cat,#gameReveal .reveal-center{transition-duration:.15s!important}}`;
 document.head.append(st);
 /* Semua variasi karakter kucing dipakai di transisi: tiap reveal ganti 4 pose, bergilir sampai semua tampil. */
 const RCATS=['Cat_01_Hold_Potato','Cat_02_Point_Right','Cat_03_Point_Left','Cat_04_Point_Up','Cat_05_Run_Right','Cat_07_Wave','Cat_08_Jump_Cheer','Cat_09_Walk'].map(n=>'assets/'+n+'.png');
 RCATS.forEach(s=>{const i=new Image();i.src=s});
 let rcI=0;
 window.CWGameReveal=()=>{const el=document.getElementById('gameReveal');if(!el)return;
  const imgs=[...el.querySelectorAll('.reveal-cat')];
  if(imgs.length&&RCATS.length){const n=RCATS.length,start=rcI;rcI=(rcI+1)%n;imgs.forEach((im,k)=>{im.src=RCATS[(start+k*2)%n]})}
  el.classList.remove('is-opening');el.classList.add('is-on');requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('is-opening')));setTimeout(()=>{el.classList.remove('is-on','is-opening')},2000)};
})();
