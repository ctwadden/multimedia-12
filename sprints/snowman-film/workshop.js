
for (const button of document.querySelectorAll('[data-toggle]')) {
 button.addEventListener('click',()=>{const name=button.dataset.toggle;const show=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',show);for(const el of document.querySelectorAll('[data-support="'+name+'"]')){el.hidden=!show;if(el.tagName==='DETAILS')el.open=show;}});
}
document.getElementById('read-aloud').onclick=()=>{const status=document.getElementById('audio-status');if(!('speechSynthesis' in window)){status.textContent='Read-aloud is unavailable. Read the learning lines below.';return;}speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance((document.querySelector('#learn')||document.querySelector('main')).innerText));status.textContent='Reading the learning lines. Nothing is recorded.';};
document.getElementById('stop-audio').onclick=()=>{if('speechSynthesis' in window)speechSynthesis.cancel();};
