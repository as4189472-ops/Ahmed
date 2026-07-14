import { ORBIT_RADII } from '../constants';

// Edit labels here to relabel the five orbiting business functions.
// `period` = seconds per full revolution (different per node = organic, non-robotic motion).
// `phase` = starting angle in radians around the hub.
// `floatAmp` / `floatPeriod` = subtle radial "breathing" so orbits never look mechanical.
export interface OrbitNodeConfig {
  id: string;
  label: string;
  radius: number;
  period: number;
  phase: number;
  floatAmp: number;
  floatPeriod: number;
  size: number;
  color: string;
  entranceDelay: number;
}

export const ORBIT_NODES: OrbitNodeConfig[] = [
  {
    id: 'maintenance',
    label: 'Maintenance',
    radius: ORBIT_RADII[0],
    period: 26,
    phase: 0,
    floatAmp: 6,
    floatPeriod: 7,
    size: 118,
    color: '#00C2FF',
    entranceDelay: 1.3,
  },
  {
    id: 'production',
    label: 'Production',
    radius: ORBIT_RADII[1],
    period: 34,
    phase: (2 * Math.PI) / 5,
    floatAmp: 7,
    floatPeriod: 9,
    size: 128,
    color: '#00E6A8',
    entranceDelay: 1.55,
  },
  {
    id: 'processing',
    label: 'Processing',
    radius: ORBIT_RADII[2],
    period: 22,
    phase: (4 * Math.PI) / 5,
    floatAmp: 8,
    floatPeriod: 8,
    size: 138,
    color: '#7FE8FF',
    entranceDelay: 1.8,
  },
  {
    id: 'procurement',
    label: 'Procurement',
    radius: ORBIT_RADII[3],
    period: 40,
    phase: (6 * Math.PI) / 5,
    floatAmp: 7,
    floatPeriod: 10,
    size: 122,
    color: '#00C2FF',
    entranceDelay: 2.05,
  },
  {
    id: 'utilities',
    label: 'Utilities',
    radius: ORBIT_RADII[4],
    period: 30,
    phase: (8 * Math.PI) / 5,
    floatAmp: 6,
    floatPeriod: 11,
    size: 118,
    color: '#00E6A8',
    entranceDelay: 2.3,
  },
];
