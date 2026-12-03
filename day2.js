const fs = require('node:fs');

const args = process.argv.slice(2);
const program = args[0].split('').filter(line => line.trim() !== '');
const waypointSequence = 'roygbv';
// const data = fs.readFileSync(args[0], 'utf8');
const getDistanceTravelled = (_program) => {
  const seen = {}

  const waypointSeqLen = waypointSequence.length;
  let totalTravelled = 0;
  let curWaypoint = 'r';

  for (let nextWaypoint of _program) {
    if (nextWaypoint == curWaypoint) {
      totalTravelled += waypointSeqLen;
      curWaypoint = nextWaypoint;
      continue;
    }
    const nextWpIdx = waypointSequence.split('').indexOf(nextWaypoint);
    const curWpIdx = waypointSequence.split('').indexOf(curWaypoint);

    if (nextWpIdx > curWpIdx) {
      totalTravelled += nextWpIdx - curWpIdx;
      curWaypoint = nextWaypoint;
      continue;
    }

    totalTravelled += waypointSeqLen - curWpIdx + nextWpIdx;
    curWaypoint = nextWaypoint;
  }

  return totalTravelled;
}

// sort program part 2
const findNextInstruction = (inst, _program) => {
  const waypointArr = waypointSequence.split('');
  const seqIdx = waypointArr.indexOf(inst);
  let seq = waypointArr.slice(0, seqIdx).reverse().concat(waypointArr.slice(seqIdx).reverse());
  if (seqIdx + 1 === waypointArr.length) {
    seq = waypointArr.slice(waypointArr.length-1).reverse().concat(waypointArr.slice(0, waypointArr.length -1).reverse())
  }

  let nextIdx = _program.indexOf(inst);
  while (nextIdx === -1) {
    const i = seq.shift();
    nextIdx = _program.indexOf(i);
  }
  const nextInst = _program[nextIdx];
  return nextInst
}

const getMaxmimumDistance = (_program) => {
  const arr = program;
  let inst = 'r'
  const sorted = [];
  while (arr.length) {
    const nextInst = findNextInstruction(inst, arr);
    arr.splice(arr.indexOf(nextInst), 1)
    sorted.push(nextInst)
    inst = nextInst;
  }
  return getDistanceTravelled(sorted);
}

console.log('partOne', getDistanceTravelled(program))
console.log('partTwo', getMaxmimumDistance(program))
