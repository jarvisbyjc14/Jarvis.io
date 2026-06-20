// ============================================
// JARVIS — lock.js
// Pantalla de contraseña simple. Cambie PASSWORD por la suya.
// ============================================

var PASSWORD = "sotomayor23";

(function () {
  if (sessionStorage.getItem('jarvis_unlocked') === 'true') return;

  document.documentElement.style.visibility = 'hidden';

  window.addEventListener('DOMContentLoaded', function () {
    var overlay = document.createElement('div');
    overlay.id = 'jarvis-lock-overlay';
    overlay.style.cssText = `
      position:fixed;inset:0;z-index:99999;
      background:#0B0D0C;
      display:flex;align-items:center;justify-content:center;
      font-family:'Space Grotesk',-apple-system,sans-serif;
    `;
    overlay.innerHTML = `
      <div style="text-align:center;padding:20px;width:100%;max-width:300px">
        <div style="width:50px;height:50px;border-radius:12px;background:linear-gradient(160deg,#2ED679,#1A8F52);display:flex;align-items:center;justify-content:center;margin:0 auto 20px;font-family:'JetBrains Mono',monospace;font-weight:600;font-size:22px;color:#0B0D0C">J</div>
        <div style="color:#EDEFEC;font-size:18px;font-weight:600;margin-bottom:6px">Jarvis</div>
        <div style="color:#5C645E;font-size:12px;font-family:'JetBrains Mono',monospace;letter-spacing:0.05em;text-transform:uppercase;margin-bottom:24px">Acceso restringido</div>
        <input type="password" id="jarvis-pw-input" placeholder="Contraseña" autocomplete="off" style="
          width:100%;padding:12px 14px;border-radius:10px;
          border:1px solid rgba(255,255,255,0.16);background:#131614;
          color:#EDEFEC;font-size:14px;text-align:center;
          font-family:'Space Grotesk',sans-serif;
        ">
        <button id="jarvis-pw-btn" style="
          width:100%;margin-top:10px;padding:12px;border-radius:10px;border:none;
          background:#2ED679;color:#0B0D0C;font-weight:600;font-size:14px;cursor:pointer;
          font-family:'Space Grotesk',sans-serif;
        ">Entrar</button>
        <div id="jarvis-pw-error" style="color:#E05C5C;font-size:12px;margin-top:12px;display:none;font-family:'JetBrains Mono',monospace">Contraseña incorrecta</div>
      </div>
    `;
    document.body.appendChild(overlay);
    document.documentElement.style.visibility = 'visible';

    var input = document.getElementById('jarvis-pw-input');
    var btn = document.getElementById('jarvis-pw-btn');
    var err = document.getElementById('jarvis-pw-error');

    function tryUnlock() {
      if (input.value === PASSWORD) {
        sessionStorage.setItem('jarvis_unlocked', 'true');
        overlay.remove();
      } else {
        err.style.display = 'block';
        input.value = '';
        input.focus();
      }
    }

    btn.addEventListener('click', tryUnlock);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') tryUnlock();
    });
    setTimeout(function () { input.focus(); }, 100);
  });
})();
