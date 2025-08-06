// Type definitions for PawSnap application

export interface PetImage {
  url: string;
  petType: 'cat' | 'dog';
}

export interface GenerateResponse {
  success: boolean;
  message: string;
  url?: string;
  petType?: 'cat' | 'dog';
}

export type PetType = 'cat' | 'dog';

export interface CanvasConfig {
  width: number;
  height: number;
  fontSize: number;
  fontFamily: string;
  textColor: string;
  strokeColor: string;
  strokeWidth: number;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
  gradient: string;
}

export interface Stat {
  value: string;
  label: string;
  color: 'blue' | 'purple' | 'green' | 'red';
}
