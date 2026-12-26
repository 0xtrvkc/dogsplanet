// Obstacles for any world: turns that world's shapes into meshes.
import * as THREE from 'three';
import { Builder, raise } from './builder.js';
import { Garden, planted } from './garden.js';
import { WORLD } from './worlds/index.js';
const DEF = WORLD.obstacles, cache = {};
/** low: jump. high: slide. tall: go round. */
export const KIND = Object.fromEntries(Object.entries(DEF).map(([id, d]) => [id, d.kind])), SHAPES = Object.fromEntries(Object.entries(DEF).map(([id, d]) => [id, d.shapes.length]));
export const SHARDS = Object.fromEntries(Object.entries(DEF).map(([id, d]) => [id, d.shards])), BARKABLE = new Set(Object.keys(DEF).filter(id => DEF[id].bark)), info = id => DEF[id];
export function obstacleData(id, v = 0) { const b = new Builder(id.length * 31 + id.charCodeAt(0) + v * 97), G = new Garden(b); b.snow = DEF[id].snow ?? .9; DEF[id].shapes[v](b, G); return { b: b.data(), g: G.data() }; }
export function prepObstacle(id, v = 0, d) { if (!cache[id + v]) { const g = new THREE.Group(); d ||= obstacleData(id, v); g.add(...[raise(d.b), ...planted(d.g)].filter(Boolean)); cache[id + v] = g; } return cache[id + v]; }
export const obstacleMesh = (id, v) => prepObstacle(id, v).clone();
