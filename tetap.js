/* tetap.js — bantu admin simpan & pindahkan media (khusus admin) */
(function(){
  const ft = document.querySelector('footer');
  if(!ft) return;

  const box = document.createElement('div');
  box.className = 'row adm';   /* <-- ini kuncinya, class "adm" */
  box.style.cssText = 'justify-content:center;margin-top:10px';
  box.innerHTML =
    '<button class="adm" id="dlBg">Unduh video latar tersimpan</button>' +
    '<button class="adm" id="dlF">Unduh film tersimpan</button>' +
    '<button class="adm" id="dlPhotos">Unduh foto momen tersimpan</button>';
  ft.insertBefore(box, ft.querySelector('p'));

  const photoDialog = document.createElement('dialog');
  photoDialog.id = 'savedPhotos';
  photoDialog.innerHTML =
    '<h3>Foto momen tersimpan</h3>' +
    '<p class="sub" id="savedPhotosInfo"></p>' +
    '<div class="saved-photos" id="savedPhotosList"></div>' +
    '<p class="sub" style="margin:14px 0 0">Untuk deploy: unduh foto dan data momen, lalu taruh semuanya di folder foto.</p>' +
    '<div class="row" style="margin-top:18px;justify-content:space-between">' +
    '<button type="button" class="main" id="downloadManifest">Unduh data momen</button>' +
    '<button type="button" id="savedPhotosClose">Tutup</button></div>';
  document.body.appendChild(photoDialog);

  const unduh = async (k, nama, tujuan) => {
    try {
      const b = await idbGet(k);
      if (!b) { alert('Belum ada file tersimpan di browser ini.'); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(b);
      a.download = nama;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      alert('Sudah diunduh. Taruh di folder "' + tujuan + '" supaya permanen.');
    } catch (e) { alert('Gagal: ' + e.message); }
  };

  const filename = value => String(value || 'foto')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'foto';

  const photoFilename = (moment, index) =>
    filename(moment.title) + '-' + filename(moment.id) + '-' + (index + 1) + '.jpg';

  const downloadBlob = (blob, name) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  const downloadManifest = () => {
    const moments = S.moments.map(moment => ({
      ...moment,
      slides: moment.slides.map((slide, index) => ({
        ...slide,
        img: slide.img && slide.img.startsWith('data:image/')
          ? 'foto/' + photoFilename(moment, index)
          : slide.img
      }))
    }));
    const manifest = { cname: S.cname, cmsg: S.cmsg, moments };
    downloadBlob(new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json;charset=utf-8' }), 'momen.json');
  };

  const showPhotos = () => {
    const photos = [];
    S.moments.forEach(moment => {
      moment.slides.forEach((slide, index) => {
        if (slide.img) {
          photos.push({ moment, slide, index });
        }
      });
    });

    const list = photoDialog.querySelector('#savedPhotosList');
    const info = photoDialog.querySelector('#savedPhotosInfo');
    info.textContent = photos.length
      ? photos.length + ' foto tersimpan dari ' + S.moments.length + ' momen.'
      : 'Belum ada foto momen tersimpan. Tambahkan foto melalui tombol Ubah pada momen.';
    list.replaceChildren();

    photos.forEach(({ moment, slide, index }) => {
      const item = document.createElement('div');
      item.className = 'saved-photo';
      const image = document.createElement('img');
      image.src = slide.img;
      image.alt = slide.cap || moment.title || 'Foto momen';
      const detail = document.createElement('div');
      const title = document.createElement('b');
      title.textContent = moment.title || 'Momen';
      const caption = document.createElement('span');
      caption.textContent = slide.cap || 'Foto ' + (index + 1);
      detail.append(title, caption);
      const download = document.createElement('a');
      download.className = 'button';
      download.textContent = 'Unduh';
      download.href = slide.img;
      download.download = photoFilename(moment, index);
      item.append(image, detail, download);
      list.appendChild(item);
    });

    photoDialog.showModal();
  };

  box.querySelector('#dlBg').onclick = () => unduh('bg', 'latar.mp4', 'video/latar.mp4');
  box.querySelector('#dlF').onclick  = () => unduh('film', 'film.mp4', 'film/film.mp4');
  box.querySelector('#dlPhotos').onclick = () => {
    if (role !== 'admin') return;
    showPhotos();
  };
  photoDialog.querySelector('#downloadManifest').onclick = downloadManifest;
  photoDialog.querySelector('#savedPhotosClose').onclick = () => photoDialog.close();

  /* minta browser supaya tidak menghapus storage sendiri */
  if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().then(ok => console.log('Penyimpanan permanen:', ok));
  }
})();