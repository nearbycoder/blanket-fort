// 12 coastal twilight-to-foggy-night shifts, vessels, cocoa ingredients, and Canvas 2D ships.

export const SHIFTS = [
  { num: 1, name: 'Golden Dusk', ships: 3, fog: 0.05, speed: 24, skyTop: '#32588c', skyBot: '#f0a065', sea: '#1d4f78' },
  { num: 2, name: 'Amber Sunset', ships: 3, fog: 0.12, speed: 27, skyTop: '#2a4578', skyBot: '#e3806b', sea: '#19456b' },
  { num: 3, name: 'Rose Twilight', ships: 4, fog: 0.18, speed: 30, skyTop: '#263363', skyBot: '#b56e96', sea: '#163d61' },
  { num: 4, name: 'Violet Evening', ships: 4, fog: 0.24, speed: 32, skyTop: '#1d254f', skyBot: '#7c5d99', sea: '#133557' },
  { num: 5, name: 'Starlit Tide', ships: 4, fog: 0.28, speed: 35, skyTop: '#131d40', skyBot: '#394f82', sea: '#112f4f' },
  { num: 6, name: 'Silver Mist', ships: 5, fog: 0.42, speed: 36, skyTop: '#16243d', skyBot: '#4c657d', sea: '#13344d' },
  { num: 7, name: 'Coastal Fog', ships: 5, fog: 0.55, speed: 38, skyTop: '#18283b', skyBot: '#5e7687', sea: '#143347' },
  { num: 8, name: 'Lantern Haze', ships: 5, fog: 0.62, speed: 40, skyTop: '#121c33', skyBot: '#3d536b', sea: '#102b40' },
  { num: 9, name: 'Midnight Watch', ships: 6, fog: 0.52, speed: 43, skyTop: '#0b1226', skyBot: '#213659', sea: '#0d233b' },
  { num: 10, name: 'Deep Sea Fog', ships: 6, fog: 0.7, speed: 44, skyTop: '#121d2b', skyBot: '#465d6e', sea: '#0f2738' },
  { num: 11, name: 'Stormy Squall', ships: 6, fog: 0.65, speed: 48, skyTop: '#0d1524', skyBot: '#2d3f54', sea: '#0b2033' },
  { num: 12, name: 'Dawn Patrol', ships: 7, fog: 0.48, speed: 50, skyTop: '#1f3661', skyBot: '#e8a27c', sea: '#19456b' },
];

export const VESSELS = [
  { name: 'SS Sea Robin', kind: 'Fishing Trawler', hull: '#d9534f', sail: '#fff5e0' },
  { name: 'HMS Clover Mail', kind: 'Mail Schooner', hull: '#3d7ec2', sail: '#fffaf0' },
  { name: 'Tugboat Bramble', kind: 'Harbour Tug', hull: '#e08b36', sail: '#ffe8a8' },
  { name: 'Puffin Ferry', kind: 'Island Ferry', hull: '#4ea371', sail: '#fff8ec' },
  { name: 'Lantern Gull', kind: 'Sailing Sloop', hull: '#8e57b5', sail: '#ffeed6' },
  { name: 'Cedar Star', kind: 'Timber Barge', hull: '#a86938', sail: '#f7e5c6' },
  { name: 'Teapot Clipper', kind: 'Tea Clipper', hull: '#388a8c', sail: '#fffaf0' },
  { name: 'Aurora Brig', kind: 'Research Brig', hull: '#c94c78', sail: '#fff3db' },
  { name: 'Barnacle Bell', kind: 'Pilot Boat', hull: '#d99e32', sail: '#fffaf0' },
  { name: 'Mackerel Moon', kind: 'Trawler', hull: '#4d6ea8', sail: '#ffecc2' },
];

export const COCOA_MILKS = [
  { id: 'whole', name: 'Warm Milk' },
  { id: 'oat', name: 'Creamy Oat' },
  { id: 'cider', name: 'Spiced Cider' },
];

export const COCOA_FLAVORS = [
  { id: 'dark', name: 'Harbour Dark Cocoa', color: '#5c321c' },
  { id: 'caramel', name: 'Sea-Salt Caramel', color: '#9c5a28' },
  { id: 'mint', name: 'Peppermint Cocoa', color: '#4d3b32' },
];

export const COCOA_TOPS = [
  { id: 'mallows', name: 'Toasted Mallows' },
  { id: 'cream', name: 'Whipped Cream' },
  { id: 'cinnamon', name: 'Cinnamon Swirl' },
];

export function drawShip(c, ship, t) {
  c.save();
  c.translate(ship.x, ship.y + Math.sin(t * 2.6 + ship.phase) * 2.5);
  const flip = ship.vx > 0 ? 1 : -1;
  c.scale(flip, 1);

  // Friendly lantern glow if lit or guided
  if (ship.guided || ship.lit > 0.15) {
    const g = c.createRadialGradient(0, -10, 4, 0, -10, 34);
    g.addColorStop(0, ship.guided ? 'rgba(130, 245, 175, 0.55)' : 'rgba(255, 232, 128, 0.55)');
    g.addColorStop(1, 'rgba(255, 232, 128, 0)');
    c.fillStyle = g;
    c.beginPath(); c.arc(0, -10, 34, 0, 7); c.fill();
  }

  // Mast & sail
  c.fillStyle = '#5c3c22';
  c.fillRect(-2, -32, 4, 28);
  c.fillStyle = ship.vessel.sail;
  c.strokeStyle = '#182b3d';
  c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(2, -30); c.quadraticCurveTo(20, -18, 16, -6); c.lineTo(2, -6); c.closePath();
  c.fill(); c.stroke();

  // Hull
  c.fillStyle = ship.vessel.hull;
  c.beginPath();
  c.moveTo(-22, -4); c.lineTo(24, -4); c.lineTo(16, 10); c.lineTo(-16, 10); c.closePath();
  c.fill(); c.stroke();

  // Cabin window glow
  c.fillStyle = '#ffe585';
  c.fillRect(-10, -2, 8, 5);
  c.fillRect(2, -2, 6, 5);

  c.restore();

  // Guidance progress halo above unguided ship
  if (!ship.guided && ship.progress > 0.02) {
    c.save();
    c.strokeStyle = '#7cf5a8';
    c.lineWidth = 3.5;
    c.beginPath();
    c.arc(ship.x, ship.y - 14, 24, -Math.PI / 2, -Math.PI / 2 + ship.progress * Math.PI * 2);
    c.stroke();
    c.restore();
  }
}

export function drawLogSheet(c, logEntries, completedCount) {
  c.fillStyle = '#fdf4e1';
  c.fillRect(0, 0, 320, 320);
  c.strokeStyle = '#255b8a';
  c.lineWidth = 4;
  c.strokeRect(10, 10, 300, 300);

  // Header band
  c.fillStyle = '#255b8a';
  c.fillRect(16, 16, 288, 52);
  c.fillStyle = '#ffe585';
  c.font = 'bold 18px sans-serif';
  c.textAlign = 'center';
  c.fillText('LIGHTHOUSE KEEPER LOG', 160, 42);
  c.fillStyle = '#e8f4ff';
  c.font = 'bold 12px sans-serif';
  c.fillText(`${logEntries.length} Ships Guided · ${completedCount}/12 Shifts`, 160, 60);

  // Small lighthouse badge
  c.fillStyle = '#d9483b';
  c.beginPath(); c.moveTo(46, 114); c.lineTo(54, 84); c.lineTo(66, 84); c.lineTo(74, 114); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.fillRect(52, 92, 16, 7);
  c.fillStyle = '#ffe270'; c.fillRect(54, 78, 12, 6);

  // Recent guided vessels list
  c.textAlign = 'left';
  c.fillStyle = '#183652';
  c.font = 'bold 13px sans-serif';
  c.fillText('Recent Safe Arrivals:', 92, 94);
  c.font = '12px sans-serif';
  const recent = logEntries.slice(0, 6);
  if (!recent.length) {
    c.fillText('Ready for twilight watch!', 92, 118);
  } else {
    recent.forEach((entry, i) => {
      c.fillStyle = '#234a6e';
      c.fillText(`★ ${entry.name} (${entry.shift})`, 26, 138 + i * 26);
    });
  }

  c.fillStyle = '#b57b24';
  c.font = 'bold 12px sans-serif';
  c.textAlign = 'center';
  c.fillText('Safe Harbours & Warm Cocoa', 160, 298);
}
