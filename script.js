"use strict";
(() => {
  const root=document.documentElement,body=document.body,reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const safeStore={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
  // Theme, high-contrast, and accent preference controls.
  const saved=safeStore.get("mj-theme");if(saved==="light"||saved==="dark")root.dataset.theme=saved;
  const themeBtn=document.querySelector("#themeToggle");function updateTheme(){if(themeBtn){themeBtn.innerHTML=root.dataset.theme==="dark"?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';themeBtn.setAttribute("aria-label",root.dataset.theme==="dark"?"Aktifkan mode terang":"Aktifkan mode gelap")}}
  updateTheme();themeBtn?.addEventListener("click",()=>{root.dataset.theme=root.dataset.theme==="dark"?"light":"dark";safeStore.set("mj-theme",root.dataset.theme);updateTheme()});
  const contrast=document.querySelector("#contrastToggle");if(safeStore.get("mj-contrast")==="on")body.classList.add("high-contrast");contrast?.addEventListener("click",()=>{body.classList.toggle("high-contrast");safeStore.set("mj-contrast",body.classList.contains("high-contrast")?"on":"off");contrast.setAttribute("aria-label",body.classList.contains("high-contrast")?"Matikan kontras tinggi":"Aktifkan kontras tinggi")});
  const picker=document.querySelector("#accentPicker");const color=safeStore.get("mj-accent");if(color&&/^#[0-9a-f]{6}$/i.test(color))applyAccent(color);function applyAccent(hex){root.style.setProperty("--accent",hex);const n=parseInt(hex.slice(1),16);root.style.setProperty("--accent-rgb",`${n>>16},${(n>>8)&255},${n&255}`)}picker?.addEventListener("input",e=>{applyAccent(e.target.value);safeStore.set("mj-accent",e.target.value)});
  // Responsive menu and active section state.
  const menu=document.querySelector("#mobileMenu"),nav=document.querySelector(".main-nav");function closeMenu(){nav?.classList.remove("open");menu?.setAttribute("aria-expanded","false");menu?.setAttribute("aria-label","Buka navigasi")};menu?.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened));menu.setAttribute("aria-label",opened?"Tutup navigasi":"Buka navigasi")});nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenu();closeSearch()}});
  const sections=[...document.querySelectorAll("main section[id]")],links=[...document.querySelectorAll(".nav-link")];if("IntersectionObserver"in window){const navObs=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){links.forEach(a=>{const active=a.hash==="#"+entry.target.id;a.classList.toggle("active",active);if(active)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>navObs.observe(s))}
  // Gentle one-time reveal, disabled for reduced-motion preference.
  if(!reduceMotion&&"IntersectionObserver"in window){body.classList.add("js-motion");const obs=new IntersectionObserver((entries,observer)=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.1,rootMargin:"0px 0px -25px 0px"});document.querySelectorAll(".reveal").forEach((el,i)=>{el.style.transitionDelay=`${Math.min(i%4,3)*65}ms`;obs.observe(el)})}
  // Type label cycles through the roles already listed in the portfolio.
  const role=document.querySelector("#roleText");let roles=document.documentElement.lang==="en"?["Hardware Technician","IT Support","Software Troubleshooting"]:["Teknisi Perangkat Keras","Dukungan IT","Pemecahan Masalah Software"];if(role&&!reduceMotion){let r=0,c=roles[0].length,erase=true;window.addEventListener("mj:languagechange",e=>{roles=e.detail.language==="en"?["Hardware Technician","IT Support","Software Troubleshooting"]:["Teknisi Perangkat Keras","Dukungan IT","Pemecahan Masalah Software"];r=0;c=0;erase=false;role.textContent=""});const tick=()=>{if(erase){c--;role.textContent=roles[r].slice(0,Math.max(c,0));if(c<=0){erase=false;r=(r+1)%roles.length}}else{c++;role.textContent=roles[r].slice(0,c);if(c>=roles[r].length){erase=true;setTimeout(tick,1350);return}}setTimeout(tick,erase?42:72)};setTimeout(tick,1800)}
  // Filter cards by topic.
  const filters=[...document.querySelectorAll(".filter-tab")],cards=[...document.querySelectorAll(".project-card[data-category]")],count=document.querySelector("#projectCount");let visibleProjectCount=cards.filter(card=>!card.hidden).length;const updateProjectCount=()=>{if(count)count.textContent=root.lang==="en"?`Showing ${visibleProjectCount} project${visibleProjectCount===1?"":"s"}`:`Menampilkan ${visibleProjectCount} proyek`};filters.forEach(btn=>btn.addEventListener("click",()=>{let n=0;filters.forEach(b=>{const active=b===btn;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});cards.forEach(card=>{const show=btn.dataset.filter==="all"||card.dataset.category===btn.dataset.filter;card.hidden=!show;if(show)n++});visibleProjectCount=n;updateProjectCount()}));window.addEventListener("mj:languagechange",updateProjectCount);
  // Search across named sections, projects, skills and credentials. Keyboard shortcut: /.
  const modal=document.querySelector("#searchModal"),open=document.querySelector("#searchOpen"),close=document.querySelector("#searchClose"),input=document.querySelector("#siteSearch"),results=document.querySelector("#searchResults");const index=[...document.querySelectorAll("main section[id]")].map(s=>({title:s.querySelector("h1,h2")?.textContent.trim()||s.id,href:"#"+s.id,description:s.innerText.replace(/\s+/g," ").slice(0,180),section:s.id}));const projectIndex=[...cards].map(c=>({title:c.querySelector("h3")?.textContent||"Project",href:c.querySelector(".project-thumb")?.href||"#projects",description:c.innerText.replace(/\s+/g," ").slice(0,150),section:"Project"}));const searchIndex=[...index,...projectIndex];function showSearch(){modal.classList.add("open");modal.setAttribute("aria-hidden","false");input?.focus()}function closeSearch(){modal?.classList.remove("open");modal?.setAttribute("aria-hidden","true")}open?.addEventListener("click",showSearch);close?.addEventListener("click",closeSearch);modal?.addEventListener("click",e=>{if(e.target===modal)closeSearch()});document.addEventListener("keydown",e=>{if(e.key==="/"&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();showSearch()}});input?.addEventListener("input",()=>{const q=input.value.trim().toLowerCase();results.innerHTML="";if(!q){results.innerHTML='<p class="search-hint">Mulai ketik untuk mencari.</p>';return}const found=searchIndex.filter(item=>(item.title+" "+item.description+" "+item.section).toLowerCase().includes(q)).slice(0,8);if(!found.length){results.innerHTML='<p class="search-hint">Tidak ada hasil yang cocok.</p>';return}found.forEach(item=>{const a=document.createElement("a");a.className="search-result";a.href=item.href;a.innerHTML=`<span>${escapeHtml(item.title)}</span><small>${escapeHtml(item.section)}</small>`;a.addEventListener("click",closeSearch);results.append(a)})});function escapeHtml(s){return String(s).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]))}
  // Contact form uses browser mail client; no fake server-send claim.
  const form=document.querySelector("#contactForm"),status=document.querySelector("#formStatus");form?.addEventListener("submit",e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form),name=String(d.get("name")).trim(),email=String(d.get("email")).trim(),subject=String(d.get("subject")).trim(),message=String(d.get("message")).trim();if(name.length<2||subject.length<3||message.length<10){status.textContent="Mohon periksa kembali isian kamu.";return}status.textContent="Aplikasi email akan dibuka. Periksa isi pesan lalu kirim dari aplikasi email.";location.href=`mailto:jovanorpl1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`)}`});
  const year=document.querySelector("#year");if(year)year.textContent=new Date().getFullYear();
})();


// Consistent bilingual text layer for all portfolio pages.
// Text is always translated from its original value, so toggling languages never stacks translations.
(()=>{
 const pairs=[
  ['Tentang saya','About me'],['Keahlian & kompetensi','Skills & expertise'],['Layanan yang saya tekuni','Services I explore'],['Proyek terbaru','Latest projects'],['Sertifikat yang diperoleh','Certificates earned'],['Mari terhubung',"Let's connect"],['Arsip Sertifikat','Certificate archive'],['Portofolio Mahendra Jovano Sandrian','Mahendra Jovano Sandrian — Portfolio'],['Arsip Sertifikat — Mahendra Jovano Sandrian','Certificate Archive — Mahendra Jovano Sandrian'],
  ['Lewati ke konten','Skip to content'],['Lewati ke konten utama','Skip to main content'],['Navigasi utama','Main navigation'],['Buka navigasi','Open navigation'],['Tutup navigasi','Close navigation'],['Ganti bahasa','Switch language'],
  ['Portofolio','Portfolio'],['Sertifikat','Certificate'],['Arsip','archive'],['ARSIP SERTIFIKAT','CERTIFICATE ARCHIVE'],['Budidaya Tanaman','Plant Cultivation'],['Portofolio Teknologi Mahendra Jovano Sandrian','Mahendra Jovano Sandrian Technology Portfolio'],['PORTOFOLIO TEKNOLOGI PRIBADI','PERSONAL TECH PORTFOLIO'],
  ['Beranda','Home'],['Tentang','About'],['Aktifkan mode terang','Enable light mode'],['Aktifkan mode gelap','Enable dark mode'],['Matikan kontras tinggi','Turn off high contrast'],['Aktifkan kontras tinggi','Enable high contrast'],['Tutup pencarian','Close search'],['Tutup sertifikat','Close certificate'],['Display preferences','Preferensi tampilan'],['Preferensi tampilan','Display preferences'],['Arsip Sertifikat','Certificate Archive'],['Budidaya Tanaman | Mahendra Jovano Sandrian','Plant Cultivation | Mahendra Jovano Sandrian'],['Perakitan Komputer | Mahendra Jovano Sandrian','Computer Assembly | Mahendra Jovano Sandrian'],['Servis Perangkat Keras | Mahendra Jovano Sandrian','Hardware Service | Mahendra Jovano Sandrian'],['Keahlian','Skills'],['Layanan','Services'],['Proyek','Projects'],['Sertifikat','Certificates'],['Kontak','Contact'],
  ['HALO, SELAMAT DATANG','HELLO, WELCOME'],['Mengembangkan keterampilan.','Building skills.'],['Memperbaiki perangkat.','Fixing things.'],['Saya','I am'],['Jelajahi karya','Explore my work'],['Hubungi saya','Contact me'],['Lihat proyek','View projects'],['Lihat detail','View details'],
  ['Perangkat Keras & Sistem','Hardware & Systems'],['Jelajahi · Diagnosis · Pelajari','Explore · Diagnose · Learn'],['Selalu belajar','Always learning'],['Satu proyek setiap waktu','One project at a time'],['Perangkat keras','Hardware'],['Pemecahan masalah','Troubleshooting'],['GULIR UNTUK MENJELAJAHI','SCROLL TO EXPLORE'],['Rasa ingin tahu kecil dapat membawa kita jauh.','A little curiosity goes a long way.'],
  ['01 / PROFIL','01 / PROFILE'],['PENGENALAN SINGKAT','A SHORT INTRODUCTION'],['saya','me'],['Rasa ingin tahu adalah awal dari setiap perbaikan yang baik dan ide baru.','Curiosity is where every good repair and every new idea begins.'],['SIAPA SAYA','WHO I AM'],['Penggemar teknologi','Technology enthusiast'],['dengan','with a'],['pola pikir yang berorientasi praktik.','hands-on mindset.'],
  ['Saya adalah pelajar yang memiliki ketertarikan pada teknologi komputer, terutama perangkat keras, dukungan IT, dan troubleshooting perangkat lunak. Saya senang mempelajari hal baru, memahami cara kerja komponen, merawat perangkat, serta mencari solusi ketika sistem atau aplikasi mengalami kendala.','I am a student interested in computer technology, especially hardware, IT support, and software troubleshooting. I enjoy learning, understanding components, maintaining devices, and finding solutions when systems or applications encounter issues.'],
  ['pelajar yang tertarik pada perangkat keras komputer, dukungan IT, pemecahan masalah software, dan eksplorasi teknologi kreatif.','a student interested in computer hardware, IT support, software troubleshooting, and creative technology.'],
  ['Portofolio ini berisi dokumentasi pembelajaran dan proyek yang saya kerjakan sebagai bagian dari proses berkembang di bidang teknologi.','This portfolio documents my learning and projects as I continue to grow in technology.'],
  ['Nama','Name'],['Subjek','Subject'],['Pesan','Message'],['Diagnostik perangkat lunak','Software diagnostics'],['Fokus','Focus'],['Perangkat Keras & Perangkat Lunak','Hardware & Software'],['Status','Status'],['Pelajar / Pembelajar','Student / Learner'],['Lokasi','Location'],['Pahami masalahnya.','Understand the problem.'],['Lalu cari solusinya.','Then make it work.'],['CARA SAYA BELAJAR','MY LEARNING APPROACH'],['Dokumentasi proyek','Project documentation'],['Sertifikat online','Online certificates'],
  ['02 / PERANGKAT KEAHLIAN','02 / TOOLKIT'],['Keahlian &','Skills &'],['Keahlian &','SKILLS &'],['kompetensi','expertise'],['Keahlian yang selaras dengan layanan yang saya sediakan, dikembangkan melalui praktik dan pembelajaran.','Skills aligned with the services I offer, developed through practice and learning.'],
  ['PENGEMBANG KREATIF AI','AI CREATIVE DEVELOPER'],['Pengembang Kreatif AI','AI Creative Developer'],['Pengembangan ide berbantuan AI','AI-assisted ideation'],['Konten kreatif','Creative content'],['Pembuatan prototipe digital','Digital prototyping'],['Mengembangkan konsep kreatif, membuat konten digital, dan menyusun prototipe dengan bantuan teknologi AI.','Developing creative concepts, creating digital content, and building prototypes with the help of AI technology.'],['Tingkat keahlian','Skill level'],['Menengah · 60%','Intermediate · 60%'],
  ['DUKUNGAN IT','IT SUPPORT'],['Dukungan IT','IT Support'],['Instalasi & konfigurasi','Installation & configuration'],['Perawatan perangkat','Device maintenance'],['Diagnostik sistem','System diagnostics'],['Menangani instalasi, konfigurasi, pemeliharaan komputer, serta pemeriksaan dan bantuan kendala IT.','Handling computer installation, configuration, and maintenance, as well as IT checks and support.'],['Mahir · 90%','Advanced · 90%'],
  ['PEMECAHAN MASALAH PERANGKAT LUNAK','SOFTWARE TROUBLESHOOTING'],['Pemecahan Masalah Software','Software Troubleshooting'],['Diagnosa software','Software diagnostics'],['Sistem operasi & aplikasi','Operating systems & applications'],['Sistem operasi & aplikasi','OS & applications'],['Pemecahan masalah','Problem solving'],['Mengidentifikasi kendala sistem operasi atau aplikasi, melakukan pemeriksaan, dan menerapkan solusi yang sesuai.','Identifying operating system or application issues, performing checks, and applying suitable solutions.'],['Menengah ke atas · 80%','Upper-intermediate · 80%'],
  ['TEKNISI PERANGKAT KERAS','HARDWARE TECHNICIAN'],['Teknisi Perangkat Keras','Hardware Technician'],['Perakitan PC','PC assembly'],['Pemeriksaan komponen','Component inspection'],['Perawatan perangkat keras','Hardware maintenance'],['Melakukan identifikasi, pemeriksaan, perakitan, dan perawatan komponen serta perangkat keras komputer.','Identifying, inspecting, assembling, and maintaining computer components and hardware.'],
  ['03 / LAYANAN SAYA','03 / WHAT I DO'],['DUKUNGAN PRAKTIS & KREASI','PRACTICAL SUPPORT & CREATION'],['Layanan yang saya','Services I'],['tekuni','explore'],['Layanan dan area keahlian yang sedang saya bangun melalui pembelajaran.','Services and areas of expertise that I am developing through learning.'],
  ['Mengembangkan ide kreatif dengan bantuan teknologi AI, dari eksplorasi konsep hingga konten dan prototipe digital.','Developing creative ideas with AI, from concept exploration to digital content and prototypes.'],['Mari berdiskusi',"Let's discuss"],['Membantu instalasi, konfigurasi, perawatan perangkat komputer, dan pemeriksaan kendala dasar.','Helping with computer setup, configuration, maintenance, and basic troubleshooting.'],['Menelusuri masalah aplikasi atau sistem operasi, melakukan pemeriksaan, dan mencoba solusi yang relevan.','Investigating application or operating system issues, performing checks, and trying relevant solutions.'],['Pemeriksaan komponen, identifikasi perangkat keras, perawatan, serta dokumentasi proses perakitan atau servis perangkat.','Component inspection, hardware identification, maintenance, and documentation of device assembly or servicing.'],['Dokumentasi praktik perakitan komputer dan pemasangan berbagai komponen perangkat keras.','Documentation of computer assembly practice and installation of various hardware components.'],
  ['04 / KARYA TERPILIH','04 / SELECTED WORK'],['BELAJAR MELALUI PRAKTIK','LEARNING THROUGH MAKING'],['Proyek','Latest'],['terbaru','projects'],['Beberapa kegiatan praktik dan eksperimen yang saya dokumentasikan selama belajar.','A few hands-on activities and experiments documented along the way.'],['Semua','All'],['Praktik','Practice'],['Menampilkan 3 proyek','Showing 3 projects'],['Buka catatan proyek','Open field notes'],['01 / PROYEK TANAMAN','01 / PLANT PROJECT'],['Proyek lapangan','Field project'],['Budidaya Kangkung','Water spinach cultivation'],['Dokumentasi tanaman kangkung dalam wadah berlubang untuk membantu sirkulasi dan drainase.','Documentation of water spinach planted in a perforated container for circulation and drainage.'],['Lihat proyek','Explore project'],['02 / PERANGKAT KERAS PC','02 / PC HARDWARE'],['Praktik perakitan','Assembly practice'],['Perakitan Komputer','Computer Assembly'],['Praktik memasang kartu grafis, kabel PSU, penyimpanan, kipas, dan komponen lainnya.','Practice installing a graphics card, PSU cables, storage, fans, and other components.'],['03 / SERVIS PERANGKAT KERAS','03 / HARDWARE SERVICE'],['Pemeriksaan','Inspection'],['Servis Perangkat Keras','Hardware Service'],['Pengenalan susunan komponen laptop, baterai, motherboard, kabel fleksibel, dan konektor.','Learning the layout of laptop components, battery, motherboard, flex cables, and connectors.'],
  ['05 / PEMBELAJARAN TERVERIFIKASI','05 / VERIFIED LEARNING'],['KURSUS & PENYELESAIAN','COURSES & COMPLETION'],['yang diperoleh','earned'],['Sertifikat kursus online dengan tautan verifikasi dari penyedia.','Online course certificates with provider verification links.'],['Tiga sertifikat kursus online dengan tautan verifikasi resmi.','Three online course certificates with official verification links.'],['Verifikasi','Verify'],['Verifikasi sertifikat','Verify certificate'],['Verifikasi kredensial ↗','Verify credential ↗'],['Kredensial','Credential'],['ARSIP SERTIFIKAT','CERTIFICATE ARCHIVE'],['Buka arsip sertifikat','Open certificate archive'],
  ['Dasar struktur dokumen web, elemen HTML, dan penyusunan konten halaman.','Web document structure, HTML elements, and page content organization.'],['Dasar styling, pengaturan tampilan, warna, dan layout untuk halaman web.','CSS styling basics, visual settings, colors, and web page layouts.'],['Pengantar konsep pembelajaran mesin dan pemahaman awal penerapannya.','An introduction to machine learning concepts and their basic applications.'],
  ['06 / SAPA SAYA','06 / SAY HELLO'],['TERBUKA UNTUK BELAJAR & KOLABORASI','OPEN TO LEARNING & COLLABORATION'],['Mari',"Let's"],['terhubung','connect'],['Ada ide, pertanyaan, atau ingin berdiskusi tentang teknologi? Silakan kirim pesan.','Have an idea, a question, or want to talk about technology? Send me a message.'],['DETAIL KONTAK','CONTACT DETAILS'],['Mulai', 'Start a'],['percakapan.','conversation.'],['Terbuka untuk kolaborasi, diskusi proyek, dan kesempatan belajar bersama.','Open to collaboration, project discussions, and learning opportunities.'],['Lokasi umum','General location'],['Kirim pesan','Send a message'],['APLIKASI EMAIL','MAIL CLIENT'],['Siapkan email','Prepare email'],['Form ini memvalidasi isian lalu membuka aplikasi email; tidak mengirim otomatis.','This form validates your entries and opens your email app; it does not send automatically.'],['Aplikasi email akan dibuka. Periksa isi pesan lalu kirim dari aplikasi email.','Your email app will open. Review the message and send it from your email app.'],['Mohon periksa kembali isian kamu.','Please check your entries again.'],['Ketik kata kunci untuk mencari bagian website.','Type a keyword to search the website.'],['Mulai ketik untuk mencari.','Start typing to search.'],['Tidak ada hasil yang cocok.','No matching results.'],['Cari proyek, sertifikat, skill, atau bagian website.','Search projects, certificates, skills, or website sections.'],['Pencarian cepat','Quick search'],['Sertifikat','Certificate'],['Arsip','archive'],['Cari','Search'],['Ganti tema terang/gelap','Toggle light/dark'],['Kontras tinggi','High contrast'],['Cari konten','Search'],['Warna aksen','Accent color'],['Biru','Blue'],['Merah','Red'],['Hijau','Green'],['Ungu','Purple'],['Hemat daya / minim animasi','Eco / reduced animation'],['Performa / semua animasi','Performance / full animations'],['Kembali ke atas ↑','Back to top ↑'],['Dirancang berdasarkan rasa ingin tahu. Dibangun melalui praktik.','Designed around curiosity. Built with practice.'],['Loading portfolio','Memuat portofolio'],['Toggle light/dark','Ganti mode terang/gelap'],['High contrast','Kontras tinggi'],['Search','Cari'],['Accent color','Warna aksen'],['blue accent','aksen biru'],['red accent','aksen merah'],['green accent','aksen hijau'],['purple accent','aksen ungu'],['RGB animated','RGB bergerak'],['Toggle motion mode','Ganti mode animasi'],['Switch to full performance animations','Aktifkan animasi performa penuh'],['Switch to low-lag eco mode','Beralih ke mode hemat daya'],['Performance / full animations','Performa / animasi penuh'],['Hemat daya / minim animasi','Eco / animasi minimal'],
  ['Tentang','About'],['Proyek','Project'],['Informasi Proyek','Project Info'],['Objek','Subject'],['Aktivitas','Activity'],['Kategori','Category'],['Komponen','Components'],['Laptop','Laptop'],['Pemeriksaan dan pengenalan komponen','Inspection and component identification'],['Observasi, identifikasi, dan dokumentasi','Observation, identification, and documentation'],['Dokumentasi','Documentation'],['Foto kegiatan','Activity photo'],['Tanaman kangkung dalam wadah berlubang','Water spinach in a perforated container'],['Penanaman dan perawatan','Planting and care'],['Proyek lingkungan / praktik','Project lingkungan / praktik'],['Proyek lingkungan / praktik','Environmental / practical project'],['PROYEK TANAMAN','PLANT PROJECT'],['PERANGKAT KERAS IT','IT HARDWARE'],['SERVIS PERANGKAT KERAS','HARDWARE SERVICE'],['Motherboard, CPU cooler, GPU, PSU, storage','Motherboard, CPU cooler, GPU, PSU, storage'],['Teknisi Perangkat Keras','Hardware Technician'],['Lokasi umum','General location'],['SERTIFIKAT KURSUS','COURSE CERTIFICATE'],['← Kembali ke Portofolio','← Back to portfolio'],['Kembali ke Portofolio ↑','Back to portfolio ↑'],['← Kembali ke Portfolio','← Back to portfolio'],['Kembali ke Portfolio ↑','Back to portfolio ↑'],
  ['Dokumentasi praktik membuka dan memeriksa bagian dalam laptop untuk melihat susunan komponen perangkat keras serta koneksi antarbagian.','Documentation of opening and inspecting a laptop to examine hardware components and their connections.'],['Melalui kegiatan ini, saya mengenali komponen seperti baterai, motherboard, kabel fleksibel, konektor, dan bagian penyimpanan serta mempelajari pentingnya pemeriksaan yang teliti saat melakukan perawatan perangkat.','Through this activity, I identified components such as the battery, motherboard, flex cables, connectors, and storage, and learned the importance of careful inspection during device maintenance.'],['Foto ini menjadi dokumentasi pembelajaran hardware dan proses mengenali komponen internal laptop.','This photo documents hardware learning and the process of identifying internal laptop components.'],['Proyek penanaman kangkung yang ditempatkan di dalam wadah sampah berlubang. Lubang pada wadah membantu aliran udara dan pembuangan air sehingga media tanam tidak terlalu tergenang.','A water spinach planting project using a perforated container. The holes support airflow and drainage, preventing the growing medium from becoming waterlogged.'],['Tujuan kegiatan tersebut adalah mempraktikkan cara penanaman, menempatkan tanaman, serta mengamati pertumbuhan dan kondisi tanaman secara langsung.','The activity aims to practice planting, positioning plants, and observing their growth and condition.'],['Kegiatan praktik perakitan komputer dengan motherboard, prosesor dan pendingin, kartu grafis, power supply, media penyimpanan(HDD), serta kabel-kabel pada PSu dan komponen yang dipasang.','A PC assembly activity involving the motherboard, processor and cooler, graphics card, power supply, HDD storage, and component cables.'],['Kegiatan ini melatih pemahaman tentang fungsi komponen, urutan pemasangan, manajemen kabel, keterampilan, pengetahuan tentang hardware pada pc','This activity builds understanding of component functions, installation order, cable management, and PC hardware skills.'],
  ['Sertifikat kursus','Course certificate'],['Foto profil Mahendra Jovano Sandrian','Mahendra Jovano Sandrian profile photo'],['Detail proyek Budidaya Kangkung','Water spinach cultivation project details'],['Detail proyek Perakitan Komputer','Computer assembly project details'],['Detail proyek Servis Perangkat Keras','Hardware service project details'],['Lihat sertifikat HTML','View HTML certificate'],['Lihat sertifikat CSS','View CSS certificate'],['Lihat sertifikat Machine Learning','View Machine Learning certificate'],['Filter proyek','Filter projects'],['Tutup tampilan sertifikat','Close certificate view'],['Foto tanaman kangkung yang ditanam dalam wadah berlubang','Water spinach grown in a perforated container'],['Dokumentasi proses perakitan dan pemasangan komponen komputer','Documentation of computer assembly and component installation'],['Bagian dalam laptop saat pemeriksaan perangkat keras','Laptop internals during hardware inspection'],['Preferensi tampilan','Display preferences'],['Cari project, skill, sertifikat...','Search projects, skills, certificates...'],['© 2026 Mahendra Jovano Sandrian. Portofolio.','© 2026 Mahendra Jovano Sandrian. Portfolio.']
 ];
 const idToEn=new Map(),enToId=new Map();
 for(const [id,en] of pairs){idToEn.set(id,en);if(!enToId.has(en))enToId.set(en,id)}
 const escapeRegExp=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
 const translate=(value,target)=>{
  const map=target==='en'?idToEn:enToId;
  const trimmed=value.trim();if(map.has(trimmed))return value.replace(trimmed,map.get(trimmed));
  const keys=[...map.keys()].filter(k=>k.length>2).sort((a,b)=>b.length-a.length);
  if(!keys.length)return value;
  const pattern=new RegExp(`(^|[^\\p{L}\\p{N}])(${keys.map(escapeRegExp).join('|')})(?=$|[^\\p{L}\\p{N}])`,'gu');
  return value.replace(pattern,(match,prefix,key)=>prefix+map.get(key));
 };
 const originalText=new WeakMap(),originalAttrs=new WeakMap();
 const captureText=node=>{if(node.nodeType===Node.TEXT_NODE){if(!originalText.has(node))originalText.set(node,node.nodeValue)}else if(node.childNodes){node.childNodes.forEach(captureText)}};
 const attrNames=['aria-label','title','placeholder','alt'];
 const captureAttrs=el=>{if(!originalAttrs.has(el)){const attrs={};for(const name of attrNames)if(el.hasAttribute?.(name))attrs[name]=el.getAttribute(name);originalAttrs.set(el,attrs)}};
 captureText(document.head);captureText(document.body);document.querySelectorAll(attrNames.map(a=>`[${a}]`).join(',')).forEach(captureAttrs);
 let lang='id';try{lang=localStorage.getItem('mj-language')==='en'?'en':'id'}catch(_){ }
 const apply=next=>{
  lang=next==='en'?'en':'id';document.documentElement.lang=lang;
  const walker=document.createTreeWalker(document,NodeFilter.SHOW_TEXT);while(walker.nextNode()){const node=walker.currentNode;if(!originalText.has(node))originalText.set(node,node.nodeValue);node.nodeValue=translate(originalText.get(node),lang)}
  document.querySelectorAll(attrNames.map(a=>`[${a}]`).join(',')).forEach(el=>{captureAttrs(el);const attrs=originalAttrs.get(el);for(const [name,value] of Object.entries(attrs))el.setAttribute(name,translate(value,lang))});
  const btn=document.getElementById('languageToggle');if(btn){btn.textContent=lang==='id'?'EN':'ID';btn.setAttribute('aria-label',lang==='id'?'Switch to English':'Ganti ke Bahasa Indonesia');btn.title=lang==='id'?'Switch to English':'Ganti ke Bahasa Indonesia'}
  try{localStorage.setItem('mj-language',lang)}catch(_){ }
  window.dispatchEvent(new CustomEvent('mj:languagechange',{detail:{language:lang}}));
 };
 apply(lang);
 document.getElementById('languageToggle')?.addEventListener('click',()=>apply(lang==='id'?'en':'id'));
 // Translate controls and text inserted later by the interactive scripts.
 const observer=new MutationObserver(records=>{
  for(const record of records){
   if(record.type==='childList')record.addedNodes.forEach(node=>{if(node.nodeType===Node.TEXT_NODE){if(!originalText.has(node))originalText.set(node,node.nodeValue);node.nodeValue=translate(originalText.get(node),lang)}else if(node.nodeType===Node.ELEMENT_NODE){captureText(node);if(node.matches?.(attrNames.map(a=>`[${a}]`).join(',')))captureAttrs(node);node.querySelectorAll?.(attrNames.map(a=>`[${a}]`).join(',')).forEach(captureAttrs);for(const el of [node,...(node.querySelectorAll?.(attrNames.map(a=>`[${a}]`).join(','))||[])]){if(el.nodeType!==Node.ELEMENT_NODE)continue;const attrs=originalAttrs.get(el);if(attrs)for(const [name,value] of Object.entries(attrs)){const translated=translate(value,lang);if(el.getAttribute(name)!==translated)el.setAttribute(name,translated)}}const w=document.createTreeWalker(node,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode;n.nodeValue=translate(originalText.get(n)||n.nodeValue,lang)}}});
   if(record.type==='attributes'){const el=record.target;captureAttrs(el);const name=record.attributeName;const value=originalAttrs.get(el)?.[name];if(value!==undefined){const translated=translate(value,lang);if(el.getAttribute(name)!==translated)el.setAttribute(name,translated)}}
  }
 });
 observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:attrNames});
})();

// Polished loading intro, color presets, performance/eco mode, card feedback, and animated cursor.
(()=>{
 const root=document.documentElement,body=document.body;
 const store={get(k){try{return localStorage.getItem(k)}catch(_){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(_){}}};
 const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const finePointer=window.matchMedia('(pointer: fine)').matches;

 // Short loading intro; it is skipped when the visitor requests reduced motion.
 if(!reduceMotion&&!document.querySelector('.mj-loader')){
  const loader=document.createElement('div');loader.className='mj-loader';loader.setAttribute('aria-hidden','true');
  loader.innerHTML='<div class="mj-loader-inner"><div class="mj-loader-orb"></div><span>MAHENDRA JOVANO SANDRIAN · PORTFOLIO</span></div>';
  body.prepend(loader);
  const finish=()=>window.setTimeout(()=>loader.classList.add('done'),450);
  if(document.readyState==='complete')finish();else window.addEventListener('load',finish,{once:true});
  window.setTimeout(()=>loader.classList.add('done'),1500);
 }

 // Generate the shared preference dock on the inner pages if it is not in the HTML.
 const hadThemeControl=!!document.querySelector('#themeToggle');
 const hadContrastControl=!!document.querySelector('#contrastToggle');
 let dock=document.querySelector('.utility-dock');
 if(!dock){
  dock=document.createElement('aside');dock.className='utility-dock';dock.setAttribute('aria-label','Display preferences');
  dock.innerHTML='<button id="themeToggle" type="button" title="Toggle light/dark" aria-label="Toggle light/dark"><i class="fa-solid fa-sun"></i></button><button id="contrastToggle" type="button" title="High contrast" aria-label="Toggle high contrast"><i class="fa-solid fa-circle-half-stroke"></i></button><button id="searchOpen" type="button" title="Search" aria-label="Search"><i class="fa-solid fa-magnifying-glass"></i></button>';
  body.appendChild(dock);
 }
 if(!hadThemeControl){
  const themeButton=dock.querySelector('#themeToggle');
  const updateTheme=()=>{if(themeButton){themeButton.innerHTML=root.dataset.theme==='dark'?'<i class="fa-solid fa-sun"></i>':'<i class="fa-solid fa-moon"></i>';themeButton.setAttribute('aria-label',root.dataset.theme==='dark'?'Aktifkan mode terang':'Aktifkan mode gelap')}};
  updateTheme();themeButton?.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';store.set('mj-theme',root.dataset.theme);updateTheme()});
 }
 if(!hadContrastControl){
  const contrastButton=dock.querySelector('#contrastToggle');
  if(store.get('mj-contrast')==='on')body.classList.add('high-contrast');
  contrastButton?.addEventListener('click',()=>{body.classList.toggle('high-contrast');store.set('mj-contrast',body.classList.contains('high-contrast')?'on':'off');contrastButton.setAttribute('aria-label',body.classList.contains('high-contrast')?'Matikan kontras tinggi':'Aktifkan kontras tinggi')});
 }

 // Accent presets remain available and are stored between visits.
 if(!dock.querySelector('.mj-color-panel')){
  const panel=document.createElement('div');panel.className='mj-color-panel';panel.setAttribute('aria-label','Accent color');
  const colors=[['red','#ff5263'],['green','#35d69a'],['blue','#4d9cff'],['purple','#a277ff'],['rgb','rgb']];
  colors.forEach(([name,value])=>{const button=document.createElement('button');button.type='button';button.className='mj-color';button.dataset.color=name;button.title=name==='rgb'?'RGB animated':name+' accent';button.setAttribute('aria-label',button.title);button.style.background=name==='rgb'?'conic-gradient(red,yellow,lime,cyan,blue,magenta,red)':value;button.setAttribute('aria-pressed','false');panel.appendChild(button)});
  dock.insertBefore(panel,dock.querySelector('#searchOpen')||null);
 }
 const accentPresets={red:'#ff5263',green:'#35d69a',blue:'#4d9cff',purple:'#a277ff'};
 function setAccent(name){
  root.classList.remove('rgb-glow');
  if(name==='rgb'){root.dataset.accent='rgb';root.classList.add('rgb-glow')}
  else{delete root.dataset.accent;const hex=accentPresets[name]||accentPresets.blue;root.style.setProperty('--accent',hex);const number=parseInt(hex.slice(1),16);root.style.setProperty('--accent-rgb',`${number>>16},${(number>>8)&255},${number&255}`)}
  store.set('mj-accent-preset',name);
  dock.querySelectorAll('.mj-color').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.color===name)));
 }
 setAccent(store.get('mj-accent-preset')||'blue');
 dock.querySelectorAll('.mj-color').forEach(button=>button.addEventListener('click',()=>setAccent(button.dataset.color)));

 // A two-option toggle makes both modes visible and keyboard-accessible.
 let modeSwitch=dock.querySelector('.mj-mode-switch');
 if(!modeSwitch){
  const oldToggle=dock.querySelector('#motionToggle');
  modeSwitch=document.createElement('div');modeSwitch.className='mj-mode-switch';modeSwitch.setAttribute('role','group');modeSwitch.setAttribute('aria-label','Motion mode');
  modeSwitch.innerHTML='<span class="mj-mode-heading">MODE</span><button class="mj-mode-option" type="button" data-mode="performance"><i class="fa-solid fa-gauge-high" aria-hidden="true"></i><span>PERF</span></button><button class="mj-mode-option" type="button" data-mode="eco"><i class="fa-solid fa-leaf" aria-hidden="true"></i><span>ECO</span></button>';
  if(oldToggle)oldToggle.replaceWith(modeSwitch);else dock.appendChild(modeSwitch);
 }
 let motion=store.get('mj-motion')==='eco'?'eco':'performance';
 const modeHelp={
  id:{performance:'Mode performa: animasi penuh dan kursor animasi aktif.',eco:'Mode eco: animasi latar dan kursor dikurangi untuk penggunaan lebih ringan.'},
  en:{performance:'Performance mode: full animations and animated cursor enabled.',eco:'Eco mode: background motion and cursor effects are reduced for lighter use.'}
 };
 function updateModeLabels(){
  const language=root.lang==='en'?'en':'id';
  modeSwitch.setAttribute('aria-label',language==='en'?'Choose animation mode':'Pilih mode animasi');
  modeSwitch.querySelectorAll('[data-mode]').forEach(button=>{
   const value=button.dataset.mode;button.title=modeHelp[language][value];
   button.setAttribute('aria-label',value==='performance'?(language==='en'?'Performance mode':'Mode performa'):(language==='en'?'Eco mode':'Mode eco'));
  });
 }
 function setMotion(value){
  motion=value==='eco'?'eco':'performance';
  body.classList.toggle('mj-eco',motion==='eco');body.classList.toggle('mj-performance',motion==='performance');
  modeSwitch.querySelectorAll('[data-mode]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.mode===motion)));
  store.set('mj-motion',motion);updateModeLabels();
  if(motion==='eco')stopCursorLoop();else startCursorLoop();
 }
 modeSwitch.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>setMotion(button.dataset.mode)));
 window.addEventListener('mj:languagechange',updateModeLabels);

 // Card hover feedback plus a short pressed state for touchscreens and mouse clicks.
 const cardSelector='.panel,.project-card,.certificate-card,.service-card,.skill-card,.mini-stat,.contact-mail,.quote-panel,.art-label,.floating-chip,.detail-text,.detail-facts';
 document.querySelectorAll(cardSelector).forEach(card=>card.classList.add('mj-interactive-card'));
 let pressTimer=null;
 document.addEventListener('pointerdown',event=>{
  const card=event.target.closest(cardSelector);if(!card)return;
  card.classList.add('mj-tap-active');window.clearTimeout(pressTimer);
 },{passive:true});
 const releaseCard=()=>{document.querySelectorAll('.mj-tap-active').forEach(card=>card.classList.remove('mj-tap-active'))};
 document.addEventListener('pointerup',()=>{window.clearTimeout(pressTimer);pressTimer=window.setTimeout(releaseCard,170)},{passive:true});
 document.addEventListener('pointercancel',releaseCard,{passive:true});
 document.addEventListener('pointerout',event=>{if(event.pointerType==='touch'&&event.target.closest?.(cardSelector))releaseCard()},{passive:true});

 // Subtle 3D tilt on the profile photo in performance mode only.
 const portrait=document.querySelector('.portrait-frame');let portraitFrame=0;
 if(portrait&&finePointer&&!reduceMotion){
  document.addEventListener('pointermove',event=>{
   if(motion!=='performance'||event.pointerType==='touch'||portraitFrame)return;
   portraitFrame=requestAnimationFrame(()=>{const rect=portrait.getBoundingClientRect();const x=(event.clientX-rect.left)/rect.width-.5;const y=(event.clientY-rect.top)/rect.height-.5;portrait.style.setProperty('--tilt-x',`${(-y*6).toFixed(2)}deg`);portrait.style.setProperty('--tilt-y',`${(x*8).toFixed(2)}deg`);portraitFrame=0});
  },{passive:true});
  portrait.addEventListener('pointerleave',()=>{portrait.style.setProperty('--tilt-x','0deg');portrait.style.setProperty('--tilt-y','0deg')});
 }

 // Animated cursor: a crisp dot plus a delayed glow ring. Hidden on touch, eco, and reduced-motion devices.
 let cursorDot=null,cursorRing=null,cursorTargetX=innerWidth/2,cursorTargetY=innerHeight/2,cursorX=cursorTargetX,cursorY=cursorTargetY,cursorFrame=0,cursorVisible=false;
 function ensureCursor(){
  if(!finePointer||reduceMotion||cursorDot)return;
  cursorDot=document.createElement('div');cursorDot.className='mj-cursor-dot';cursorDot.setAttribute('aria-hidden','true');
  cursorRing=document.createElement('div');cursorRing.className='mj-cursor-ring';cursorRing.setAttribute('aria-hidden','true');
  body.append(cursorRing,cursorDot);
 }
 function cursorLoop(){
  if(!cursorRing||motion!=='performance'){cursorFrame=0;return}
  cursorX+=(cursorTargetX-cursorX)*.18;cursorY+=(cursorTargetY-cursorY)*.18;
  cursorRing.style.left=`${cursorX}px`;cursorRing.style.top=`${cursorY}px`;
  cursorFrame=requestAnimationFrame(cursorLoop);
 }
 function startCursorLoop(){
  if(!finePointer||reduceMotion)return;ensureCursor();
  if(cursorRing){cursorRing.style.display='block';cursorDot.style.display='block';if(!cursorFrame)cursorFrame=requestAnimationFrame(cursorLoop)}
 }
 function stopCursorLoop(){
  if(cursorFrame){cancelAnimationFrame(cursorFrame);cursorFrame=0}
  if(cursorRing){cursorRing.style.display='none';cursorDot.style.display='none'}
 }
 if(finePointer&&!reduceMotion){
  ensureCursor();
  document.addEventListener('pointermove',event=>{
   if(event.pointerType==='touch')return;
   cursorTargetX=event.clientX;cursorTargetY=event.clientY;
   if(cursorDot){cursorDot.style.left=`${cursorTargetX}px`;cursorDot.style.top=`${cursorTargetY}px`;cursorDot.classList.add('visible')}
   if(cursorRing)cursorRing.classList.add('visible');cursorVisible=true;
  },{passive:true});
  document.addEventListener('pointerover',event=>{const interactive=event.target.closest?.('a,button,input,textarea,select,[role="button"]');cursorRing?.classList.toggle('is-hover',!!interactive);cursorDot?.classList.toggle('is-hover',!!interactive)},{passive:true});
  document.addEventListener('pointerleave',()=>{cursorDot?.classList.remove('visible');cursorRing?.classList.remove('visible');cursorVisible=false},{passive:true});
 }
 setMotion(motion);
})();


// Certificate image lightbox.
(()=>{
 const root=document.documentElement,body=document.body;
 const getLang=()=>root.lang==='en'?'en':'id';
 // Click a certificate image to view it enlarged with its description and verification link.
 let modal=document.querySelector('#certificateLightbox');
 if(!modal){modal=document.createElement('div');modal.className='certificate-lightbox';modal.id='certificateLightbox';modal.setAttribute('aria-hidden','true');modal.innerHTML='<div class="certificate-lightbox-panel" role="dialog" aria-modal="true" aria-labelledby="lightboxTitle"><button class="certificate-lightbox-close" id="lightboxClose" type="button" aria-label="Close certificate"><i class="fa-solid fa-xmark"></i></button><div class="certificate-lightbox-image"><img id="lightboxImage" alt=""></div><div class="certificate-lightbox-caption"><p class="eyebrow" data-lightbox-label>COURSE CERTIFICATE</p><h2 id="lightboxTitle"></h2><p id="lightboxDescription"></p><a class="button button-primary" id="lightboxVerify" href="#" target="_blank" rel="noopener">Verify certificate ↗</a></div></div>';document.body.appendChild(modal)}
 const image=modal.querySelector('#lightboxImage'),title=modal.querySelector('#lightboxTitle'),desc=modal.querySelector('#lightboxDescription'),verify=modal.querySelector('#lightboxVerify'),close=modal.querySelector('#lightboxClose');
 let previousFocus=null;
 const certDescriptions={
 'Introduction to HTML':{id:'Dasar struktur dokumen web, elemen HTML, dan penyusunan konten halaman.',en:'Web document structure, HTML elements, and page content organization.'},
 'Introduction to CSS':{id:'Dasar styling, pengaturan tampilan, warna, dan layout untuk halaman web.',en:'CSS styling basics, visual settings, colors, and web page layouts.'},
 'Machine Learning for Beginners':{id:'Pengantar konsep pembelajaran mesin dan pemahaman awal penerapannya.',en:'An introduction to machine learning concepts and their basic applications.'}
 };
 const showCert=anchor=>{const im=anchor.querySelector('img');if(!im)return;previousFocus=document.activeElement;image.src=im.currentSrc||im.src;image.alt=im.alt||anchor.dataset.certTitle||'Course certificate';title.textContent=anchor.dataset.certTitle||anchor.closest('.certificate-card')?.querySelector('h3')?.textContent||'Certificate';modal.dataset.certTitle=title.textContent;modal.dataset.certDescription=anchor.dataset.certDescription||anchor.closest('.certificate-card')?.querySelector('.certificate-body p,.certificate-info p')?.textContent||'';desc.textContent=certDescriptions[modal.dataset.certTitle]?.[getLang()]||modal.dataset.certDescription;verify.href=anchor.dataset.certVerification||anchor.closest('.certificate-card')?.querySelector('.certificate-info a,.certificate-body .text-link')?.href||'#';const en=getLang()==='en';modal.querySelector('[data-lightbox-label]').textContent=en?'COURSE CERTIFICATE':'SERTIFIKAT KURSUS';desc.textContent=certDescriptions[modal.dataset.certTitle]?.[en?'en':'id']||modal.dataset.certDescription||'';verify.innerHTML=en?'Verify certificate <i class="fa-solid fa-arrow-up-right-from-square"></i>':'Verifikasi sertifikat <i class="fa-solid fa-arrow-up-right-from-square"></i>';modal.classList.add('open');modal.setAttribute('aria-hidden','false');body.style.overflow='hidden';close?.focus()};
 const hide=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');body.style.overflow='';image.src='';previousFocus?.focus()};
 document.querySelectorAll('.certificate-preview,.certificate-image-slot').forEach(a=>{a.addEventListener('click',e=>{e.preventDefault();showCert(a)})});
 close?.addEventListener('click',hide);modal.addEventListener('click',e=>{if(e.target===modal)hide()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal.classList.contains('open'))hide()});
 window.addEventListener('mj:languagechange',()=>{if(modal.classList.contains('open')){const en=getLang()==='en';modal.querySelector('[data-lightbox-label]').textContent=en?'COURSE CERTIFICATE':'SERTIFIKAT KURSUS';verify.innerHTML=en?'Verify certificate <i class="fa-solid fa-arrow-up-right-from-square"></i>':'Verifikasi sertifikat <i class="fa-solid fa-arrow-up-right-from-square"></i>'}});
})();
