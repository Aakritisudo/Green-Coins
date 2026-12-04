// Simple loading screen: a Green Coin that flips, with a soft shadow.
// Use anywhere:  <CoinLoader />   or   <CoinLoader fullscreen={false} />
const CSS = '.cl{--cl-bg:#fbfaf6;--cl-ink:#10231a;--cl-mut:#5b6b61;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:30px;background:var(--cl-bg);color:var(--cl-ink)}\n.cl-full{position:fixed;inset:0;z-index:9999}\n@media (prefers-color-scheme:dark){.cl:not([data-theme="light"]){--cl-bg:#0c1511;--cl-ink:#e8f1ec;--cl-mut:#9db0a5}}\n.cl[data-theme="dark"]{--cl-bg:#0c1511;--cl-ink:#e8f1ec;--cl-mut:#9db0a5}\n.cl-stage{position:relative;width:84px;height:110px;perspective:600px}\n.cl-coin{position:absolute;left:0;top:0;width:84px;height:84px;transform-style:preserve-3d;animation:clspin 1.8s cubic-bezier(.45,.05,.55,.95) infinite}\n.cl-coin i{position:absolute;inset:0;border-radius:50%;display:grid;place-items:center;backface-visibility:hidden;-webkit-backface-visibility:hidden;font:700 2rem/1 Inter,system-ui,sans-serif;color:#0f5c3c;background:radial-gradient(circle at 32% 28%,#fff1b0,#f2bd2c 55%,#b27a10);box-shadow:inset 0 0 0 4px #e3a91f,inset 0 0 0 7px #ffe08a,0 6px 18px rgba(178,122,16,.35)}\n.cl-coin i+i{transform:rotateY(180deg)}\n.cl-shadow{position:absolute;left:50%;bottom:0;width:62px;height:10px;margin-left:-31px;border-radius:50%;background:radial-gradient(ellipse,rgba(0,0,0,.28),transparent 70%);animation:clshadow 1.8s ease-in-out infinite}\n.cl-text{font:500 .95rem/1 Inter,system-ui,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:var(--cl-mut)}\n.cl-text b{display:inline-block;width:1.2em;text-align:left;font-weight:500}\n.cl-text b::after{content:"";animation:cldots 1.5s steps(4,end) infinite}\n@keyframes clspin{0%{transform:translateY(0) rotateY(0)}50%{transform:translateY(-12px) rotateY(540deg)}100%{transform:translateY(0) rotateY(1080deg)}}\n@keyframes clshadow{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(.7);opacity:.6}}\n@keyframes cldots{0%{content:""}25%{content:"."}50%{content:".."}75%,100%{content:"..."}}\n@media (prefers-reduced-motion:reduce){.cl-coin,.cl-shadow{animation:none}.cl-text b::after{animation:none;content:"..."}}';

export default function CoinLoader({ fullscreen = true }) {
  return (
    <div className={'cl' + (fullscreen ? ' cl-full' : '')} role="status" aria-live="polite" aria-label="Loading">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="cl-stage" aria-hidden="true">
        <div className="cl-coin"><i>G</i><i>G</i></div>
        <div className="cl-shadow" />
      </div>
      <div className="cl-text" aria-hidden="true">Loading<b /></div>
    </div>
  );
}
