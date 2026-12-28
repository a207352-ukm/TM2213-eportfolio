const menu=document.querySelector('#menu');const nav=document.querySelector('#nav');menu?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('a[href^="PASTE_"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();alert('Paste your YouTube or GitHub URL into this link in index.html, then upload the updated file to GitHub.');}));

const reuseScreenshot = document.querySelector('#reuseScreenshot');
const screenshotPlaceholder = document.querySelector('#screenshotPlaceholder');
if (reuseScreenshot && screenshotPlaceholder) {
  const showShot = () => {
    reuseScreenshot.style.display = 'block';
    screenshotPlaceholder.style.display = 'none';
  };
  if (reuseScreenshot.complete && reuseScreenshot.naturalWidth > 0) {
    showShot();
  } else {
    reuseScreenshot.addEventListener('load', showShot);
    reuseScreenshot.addEventListener('error', () => {
      reuseScreenshot.style.display = 'none';
      screenshotPlaceholder.style.display = 'flex';
    });
  }
}