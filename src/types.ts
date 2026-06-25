/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface WorkflowStep {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  badge: string;
  phase: string;
  techStat: string;
  techLabel: string;
}

export interface QcStep {
  id: number;
  title: string;
  description: string;
  details: string;
  status: 'passed' | 'pending' | 'testing';
  indicator: string;
  inspectionLog: string[];
}

export interface Accessory {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  specs: string[];
  highlights: string[];
  stockStatus: string;
  score: number; // Quality assurance score out of 100
  imagePlaceholderColor: string;
}

export interface Service {
  id: string;
  title: string;
  subheadline: string;
  description: string;
  points: string[];
  specSheet: { [key: string]: string };
  statusBadge: string;
}

export interface Booking {
  id: string;
  customerName: string;
  deviceBrand: string;
  deviceModel: string;
  issue: string;
  status: 'received' | 'qc_checking' | 'repairing' | 'qa_certifying' | 'dispatched';
  timestamp: string;
  bookingRef: string;
  qaNotes: string;
}
