// PROTOTYPE - NOT FOR PRODUCTION
// Hiệu ứng 2.5D cozy cho hình vẽ phẳng: lớp "phồng" có ánh sáng (feSpecularLighting),
// bóng trong và bóng đổ mềm. Gắn bằng CSS: svg.fig, svg.cut, svg.art { filter:url(#puff) }.
window.INK = (() => {
  function start() {
    const NS = 'http://www.w3.org/2000/svg', d = document.createElementNS(NS, 'svg');
    d.setAttribute('width', 0); d.setAttribute('height', 0); d.setAttribute('aria-hidden', 'true'); d.style.position = 'absolute';
    d.innerHTML = '<filter id="puff" x="-20%" y="-20%" width="140%" height="150%" color-interpolation-filters="sRGB">'
      + '<feGaussianBlur in="SourceAlpha" stdDeviation="3" result="b"/>'
      + '<feSpecularLighting in="b" surfaceScale="3.5" specularConstant=".6" specularExponent="22" lighting-color="#fffaf0" result="sp"><feDistantLight azimuth="225" elevation="48"/></feSpecularLighting>'
      + '<feComposite in="sp" in2="SourceAlpha" operator="in" result="hi"/>'
      + '<feOffset in="b" dx="-2.5" dy="-3.5" result="io"/><feComposite in="SourceAlpha" in2="io" operator="out" result="inner"/>'
      + '<feFlood flood-color="#7a3d22" flood-opacity=".2"/><feComposite in2="inner" operator="in" result="shade"/>'
      + '<feGaussianBlur in="SourceAlpha" stdDeviation="3.5" result="db"/><feOffset in="db" dy="6" result="do"/><feFlood flood-color="#7a4a2e" flood-opacity=".22"/><feComposite in2="do" operator="in" result="drop"/>'
      + '<feMerge><feMergeNode in="drop"/><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/><feMergeNode in="hi"/></feMerge></filter>';
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  return {};
})();
