export enum DeviceType {
  PHONE = 'Celular',
  TABLET = 'Tablet',
  PC = 'PC'
}

export enum LagLevel {
  LOW = 'Bajo',
  MEDIUM = 'Medio',
  HIGH = 'Alto',
  ALL = 'En todo momento'
}

export enum GameVersion {
  NORMAL = 'Free Fire Normal',
  MAX = 'Free Fire MAX'
}

export enum AimMode {
  DEFAULT = 'Por Defecto',
  PRECISION = 'Precisión en Mira',
  FULL_CONTROL = 'Control Total'
}

export enum FingerSize {
  SMALL = 'Pequeños',
  MEDIUM = 'Medios',
  LARGE = 'Grandes'
}

export interface ButtonPosition {
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
}

export interface UserData {
  deviceType: DeviceType;
  deviceModel: string; // Specific brand/model (e.g., Samsung A50, iPad Pro)
  androidVersion: string;
  lagLevel: LagLevel;
  ram: string;
  fps: string;
  gameVersion: GameVersion;
  buttonPosition: ButtonPosition | null;
  movementStyle: string; // "Tela", "Insano", etc.
  aimMode: AimMode;
  likesRedNumbers: boolean;
  knowsAimLift: boolean;
  hasScreenProtector: boolean;
  usesFingerSleeves: boolean; // New field for "Dediles" or "Talco"
  fingerSize: FingerSize;
}

export interface SensitivityConfig {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniper: number;
  freeLook: number;
}

export interface AiResponse {
  highSensitivity: SensitivityConfig;
  lowSensitivity: SensitivityConfig;
  highButtonSize: number; // Specific for high sens
  lowButtonSize: number; // Specific for low sens
  analysis: string; // Short explanation from AI
  tips: string[]; // List of tips and tricks
}