// Decorative line drawing inspired by sound. These are not recorded EEG traces.
const wave = document.querySelector('#wave');
const svgNS = 'http://www.w3.org/2000/svg';

function ribbon(count, colour, weight, opacity, points) {
  const group = document.createElementNS(svgNS, 'g');
  group.setAttribute('fill', 'none');
  group.setAttribute('stroke', colour);
  group.setAttribute('stroke-width', weight);
  group.setAttribute('stroke-opacity', opacity);
  for (let line = 0; line < count; line++) {
    const t = line / (count - 1);
    const path = document.createElementNS(svgNS, 'path');
    const [start, ...curves] = points(t, Math.sin(t * Math.PI));
    path.setAttribute('d', 'M' + start + ' C' + curves.flat().map(n => n.toFixed(2)).join(' '));
    group.appendChild(path);
  }
  wave.appendChild(group);
}

// Each set of Bézier curves fans out and twists around the same horizontal axis.
ribbon(25, '#bf6039', .72, .44, (t, s) => [
  [-18, 122+8*t],
  [154, 50+127*t, 175+25*t, 203-121*t, 326, 124+9*t],
  [464, 61+153*t, 464, 231-220*t, 633, 116+29*s],
  [743, 30+216*t, 817, -6+286*t, 928, 114+18*t],
  [1084, 230-189*t, 1158, 98+65*t, 1310, 108]
]);
ribbon(43, '#972f1f', .92, .86, (t, s) => [
  [-18, 120+30*t],
  [100, 144-40*t, 142+35*t, 172-126*t, 254+45*t, 116+38*t],
  [336+25*t, 64+188*t, 364+20*t, -9+208*t, 470+30*t, 127+27*t],
  [563, 235-32*t, 622, 277-291*t-36*s, 740-19*t, 172-140*t-20*s],
  [845-32*t, 70-45*t, 871+33*t, 86+165*t, 992+30*t, 135+7*t],
  [1128, 179-143*t, 1209, 139+46*t, 1300, 114+16*t]
]);
ribbon(33, '#da5a32', .83, .77, (t, s) => [
  [-18, 125],
  [168, 150-55*t, 202, 74+118*t, 320+34*t, 118+19*t],
  [472, 169-74*t, 491, 22+146*t, 602+55*t, 43+171*t],
  [757+38*t, 71+209*t, 798, 280-246*t, 969, 143-48*t],
  [1050, 79+46*t, 1114, 93+116*t, 1310, 130]
]);
