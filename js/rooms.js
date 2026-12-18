/* Room layouts. Each room is drawn on its own map page by js/app.js.
   Units are SVG units. To move a cabinet, change its x / y.
   "vbW" / "vbH" are the map's width / height; the room outline is drawn inside them. */
(function () {
  'use strict';

  /* ------------------------------ IT Store ------------------------------
     10 same-size cabinets (150 x 80). The two on the left wall are the same
     cabinet turned 90 degrees (80 x 150). */
  const LONG = 150, SHORT = 80;
  const itStore = {
    id: 'it-store',
    name: 'IT Store',
    page: 'it-store.html',
    dataVar: 'INVENTORY',
    vbW: 910, vbH: 540,
    emptyLabel: 'no list yet',
    emptyText: 'No inventory list has been added for this cabinet yet.',
    examples: ['HDMI', 'monitor', 'camera', 'F-72695', 'markers', 'projector', 'amplifier'],
    cabinets: [
      { id: 'HC-10', x: 40,  y: 40,  w: SHORT, h: LONG },
      { id: 'HC-09', x: 40,  y: 210, w: SHORT, h: LONG },
      { id: 'HC-06', x: 160, y: 40,  w: LONG,  h: SHORT },
      { id: 'HC-07', x: 330, y: 40,  w: LONG,  h: SHORT },
      { id: 'HC-08', x: 500, y: 40,  w: LONG,  h: SHORT },
      { id: 'LC-01', x: 40,  y: 430, w: LONG,  h: SHORT },
      { id: 'LC-02', x: 210, y: 430, w: LONG,  h: SHORT },
      { id: 'LC-03', x: 380, y: 430, w: LONG,  h: SHORT },
      { id: 'LC-04', x: 550, y: 430, w: LONG,  h: SHORT },
      { id: 'LC-05', x: 720, y: 430, w: LONG,  h: SHORT },
    ],
    table: { x: 178, y: 170, w: 466, h: 112 },
    projects: [
      { id: 'PRJ-FINGER', name: 'Finger Prick Simulator', lines: ['Finger Prick', 'Sim.'], x: 198, y: 189, w: 130, h: 74 },
      { id: 'PRJ-HEEL',   name: 'Heel Prick Simulator',   lines: ['Heel Prick', 'Sim.'],    x: 346, y: 189, w: 130, h: 74 },
      { id: 'PRJ-SCALP',  name: 'Scalp Block',            lines: ['Scalp', 'Block'],        x: 494, y: 189, w: 130, h: 74 },
    ],
  };

  /* ------------------------------ Sim Lab 5 ------------------------------
     Large cabinets (LC) are 150 x 150, small cabinets (HC) are 150 x 66.
     Top wall:    HC row above LC-04 .. LC-01
     Bottom wall: LC-09 .. LC-05 with the HC row below them
     The open floor between the two groups is deliberately wide
     (change MID to make it wider or narrower). */
  const W = 150, LCH = 150, HCH = 66, GAP = 18, X0 = 44, PITCH = W + GAP;
  const col = (i) => X0 + i * PITCH;
  const TOP = 36, MID = 150;
  const yHcTop = TOP, yLcTop = TOP + HCH + 8;
  const yLcBot = yLcTop + LCH + MID, yHcBot = yLcBot + LCH + 8;
  const simLab5 = {
    id: 'sim-lab-5',
    name: 'Sim Lab 5',
    page: 'sim-lab-5.html',
    dataVar: 'SIMLAB5',
    vbW: 910, vbH: yHcBot + HCH + TOP + 10,
    emptyLabel: 'Empty',
    emptyText: 'This cabinet is empty.',
    floorLabel: 'Sim Lab 5',
    floorLabelY: yLcTop + LCH + MID / 2 + 5,
    examples: ['Victoria', 'Hal', 'intubation', 'monitor', 'C-49800', 'CME-01148', 'skin'],
    cabinets: [
      { id: 'HC-04', x: col(0), y: yHcTop, w: W, h: HCH },
      { id: 'HC-03', x: col(1), y: yHcTop, w: W, h: HCH },
      { id: 'HC-02', x: col(2), y: yHcTop, w: W, h: HCH },
      { id: 'HC-01', x: col(3), y: yHcTop, w: W, h: HCH },
      { id: 'LC-04', x: col(0), y: yLcTop, w: W, h: LCH },
      { id: 'LC-03', x: col(1), y: yLcTop, w: W, h: LCH },
      { id: 'LC-02', x: col(2), y: yLcTop, w: W, h: LCH },
      { id: 'LC-01', x: col(3), y: yLcTop, w: W, h: LCH },
      { id: 'LC-09', x: col(0), y: yLcBot, w: W, h: LCH },
      { id: 'LC-08', x: col(1), y: yLcBot, w: W, h: LCH },
      { id: 'LC-07', x: col(2), y: yLcBot, w: W, h: LCH },
      { id: 'LC-06', x: col(3), y: yLcBot, w: W, h: LCH },
      { id: 'LC-05', x: col(4), y: yLcBot, w: W, h: LCH },
      { id: 'HC-09', x: col(0), y: yHcBot, w: W, h: HCH },
      { id: 'HC-08', x: col(1), y: yHcBot, w: W, h: HCH },
      { id: 'HC-07', x: col(2), y: yHcBot, w: W, h: HCH },
      { id: 'HC-06', x: col(3), y: yHcBot, w: W, h: HCH },
      { id: 'HC-05', x: col(4), y: yHcBot, w: W, h: HCH },
    ],
    table: null,
    projects: [],
  };

  window.ROOMS = { 'it-store': itStore, 'sim-lab-5': simLab5 };
})();
