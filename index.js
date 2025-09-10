// Array of your actual movie download URLs in the same order as buttons
const downloadLinks = [
  //wnesday s02;
  'https://mkvcinemas.gift/series/wednesday-s02-2025-nf-web-series-webrip-dual-audio-hindi-eng-all-episodes-480p-720p-1080p/',
  //f1 movie
  'https://3114cc9f1c81a4dc29b88482320cadbb.r2.cloudflarestorage.com/backup/19121094094.mkv?response-content-disposition=attachment%3B%20filename%3D%22F1.The.Movie.2025.2160p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-BYNDR-mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=84515343ed31f043fc9a7548c5efa819%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T140631Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=d0db2edc7beb47b9277761589dcb660759d84cc3a1ce9215d7ce8b3058a07d73',
  //baaghi 4 movie
  'https://f77d6ff5b3ae84c22786737d52d8b24d.r2.cloudflarestorage.com/backup/3265838264.mkv?response-content-disposition=attachment%3B%20filename%3D%22Baaghi%204%202025%20HDTC%201080p%20x265%20HEVC%20Hindi%20AAC%202.0%20HC-ESub%20-%20mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=180a60c894876f8a41e7af8084fec5bb%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T141011Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=153497a4ec7716ba4b3df5eb1823492104a07731183705b027e5695f630fbbed',
  // superman 2025 movie
  'https://483091ff627c1382cb6ddda2bee6f0f0.r2.cloudflarestorage.com/backup/15920243418.mkv?response-content-disposition=attachment%3B%20filename%3D%22Superman.2025.2160p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-BYNDR-mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=8e7c2e367969247c31d0a29ffa431d84%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T134927Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=85ded92d8bfc2e4e47b0dce8fe96df3e0c113f6251f1ac5cc737df8c1b6aa005',
  // the great indian kapil show s03
  'https://mkvcinemas.gift/series/the-great-indian-kapil-show-s03-2025-nf-web-series-hindi-webrip-all-episodes-480p-720p-1080p/',
  // bigg boss s19
  'https://mkvcinemas.gift/series/bigg-boss-s19-2025-web-series-hindi-jhs-webrip-all-episodes-480p-720p-1080p/',
  // metro in dino movie
  'https://68a8f12e5ace2bd5d417cae778d2ed8c.r2.cloudflarestorage.com/backup/3274060330.mkv?response-content-disposition=attachment%3B%20filename%3D%22Metro%20In%20Dino%202025%20WebRip%201080p%20Hindi%20DD%205.1%20x264%20ESub%20-%20mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=c223d60efabee6d9b015e436fde58c19%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T141250Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=3186845925bc31d73baddaa0dccd0615aa937a3a3182cf6cee1e886d17f01fa6',
//  ballerina 2025 movie
  'https://68a8f12e5ace2bd5d417cae778d2ed8c.r2.cloudflarestorage.com/backup/8675265537.mkv?response-content-disposition=attachment%3B%20filename%3D%22Ballerina%202025%20BluRay%201080p%20Hindi%20DDP%205.1%20English%20DD%205.1%20x264%20MSubs%20-%20mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=c223d60efabee6d9b015e436fde58c19%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T154216Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=8654fb7eb6c157da060f5ebe91c29d3e1f7425984d7cb25d2287b1bd1727b806',
// saiyaara 2025 movie
  'https://2e3668bc6fd0da1440592e3f20d99dff.r2.cloudflarestorage.com/backup/2602517743.mkv?response-content-disposition=attachment%3B%20filename%3D%22Saiyaara%202025%20PRE%20HDRip%201080p%20Hindi%20AAC%202.0%20x264%20-%20mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=84d5ad1ca191356aad6a3c2395a21a20%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T141506Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=34cf91d688635401a3d1590cbb260bb0b8ba5858d7d3818401cfd6183d5486dc',
  // mission impossible 2025 movie
  'https://68a8f12e5ace2bd5d417cae778d2ed8c.r2.cloudflarestorage.com/backup/20845351964.mkv?response-content-disposition=attachment%3B%20filename%3D%22Mission.Impossible.-.The.Final.Reckoning.2025.2160p.AMZN.WEB-DL.DDP5.1.Atmos.H.265-BYNDR-mkvCinemas.mkv%22&X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=c223d60efabee6d9b015e436fde58c19%2F20250910%2Fauto%2Fs3%2Faws4_request&X-Amz-Date=20250910T141905Z&X-Amz-SignedHeaders=host&X-Amz-Expires=10800&X-Amz-Signature=6d8033a1293c7076b6f720f21fa0b9a5365609cdd75adaa97128f63c2b9b241a',
];

// Select all download buttons
const downloadButtons = document.querySelectorAll('.download-btn');

// Assign href and open in new tab on click
downloadButtons.forEach((btn, index) => {
  btn.href = downloadLinks[index];
  btn.target = '_blank';  // Optional: open link in a new tab/window
});
// Add click event listener to each button
    btn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default anchor behavior
        window.open(downloadLinks[index], '_blank'); // Open link in new tab
    });
