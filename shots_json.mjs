// node shots_json.mjs : writes $WORK/shots.json (shot start times + transitions) for snd.py
import fs from 'fs';
import {SHOTS} from './film.js';
const WORK=process.env.WORK||'/tmp/ag';
fs.writeFileSync(WORK+'/shots.json',JSON.stringify(SHOTS.map(s=>({t0:s.t0,trans:s.trans}))));
console.log(SHOTS.length,'shots');
