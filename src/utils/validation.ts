import { z } from 'zod';

export const frontendLoginSchema = z.object({
  empNumberOrEmail: z
    .string()
    .min(1, 'Please enter your email'),
  password: z
    .string()
    .min(1, 'Please enter your password')
    .min(4, 'Password is too short'),
});

export const frontendUserSchema = z.object({
  fullName: z.string().min(2, 'Full Name is required'),
  email: z.string().email('Please enter a valid email address'),
  employeeNumber: z.string().optional(),
  password: z.string().min(4, 'Password is too short').optional().or(z.literal('')),
  role: z.string().min(1, 'Role is required'),
  department: z.string().min(1, 'Department is required'),
  position: z.string().min(1, 'Position is required'),
  phone: z.string().optional(),
  district: z.string().optional(),
  status: z.string().optional(),
});

export function validateLoginFrontend(empNumberOrEmail: string, password: string): { valid: boolean; error?: string } {
  if (!empNumberOrEmail || !empNumberOrEmail.trim()) {
    return { valid: false, error: 'Please enter your email' };
  }
  if (!password) {
    return { valid: false, error: 'Please enter your password' };
  }
  if (password.length < 4) {
    return { valid: false, error: 'Password is too short' };
  }
  return { valid: true };
}

// Project Validation
export function validateProjectData(data: { projectName: string; projectCode: string; budget?: number; startDate?: string; endDate?: string }) {
  if (!data.projectName || !data.projectName.trim()) {
    return { valid: false, error: 'Project name is required.' };
  }
  if (!data.projectCode || !data.projectCode.trim()) {
    return { valid: false, error: 'Project code is required.' };
  }
  if (data.budget !== undefined && (isNaN(data.budget) || data.budget < 0)) {
    return { valid: false, error: 'Project budget must be a positive number.' };
  }
  if (data.startDate && data.endDate && new Date(data.startDate) > new Date(data.endDate)) {
    return { valid: false, error: 'Start date cannot be after end date.' };
  }
  return { valid: true };
}

// Beneficiary Validation
export function validateBeneficiaryData(data: { fullName: string; age?: number; householdSize?: number; phone?: string }) {
  if (!data.fullName || !data.fullName.trim()) {
    return { valid: false, error: 'Beneficiary full name is required.' };
  }
  if (data.age !== undefined && (isNaN(data.age) || data.age < 0 || data.age > 120)) {
    return { valid: false, error: 'Please enter a valid age between 0 and 120.' };
  }
  if (data.householdSize !== undefined && (isNaN(data.householdSize) || data.householdSize < 1)) {
    return { valid: false, error: 'Household size must be at least 1.' };
  }
  return { valid: true };
}

// Activity Validation
export function validateActivityData(data: { activityName: string; venue?: string; participants?: number; budget?: number }) {
  if (!data.activityName || !data.activityName.trim()) {
    return { valid: false, error: 'Activity name is required.' };
  }
  if (data.participants !== undefined && (isNaN(data.participants) || data.participants < 0)) {
    return { valid: false, error: 'Participants count cannot be negative.' };
  }
  if (data.budget !== undefined && (isNaN(data.budget) || data.budget < 0)) {
    return { valid: false, error: 'Activity budget cannot be negative.' };
  }
  return { valid: true };
}

// Indicator Validation
export function validateIndicatorData(data: { indicatorName: string; baseline?: number; target?: number; currentValue?: number }) {
  if (!data.indicatorName || !data.indicatorName.trim()) {
    return { valid: false, error: 'Indicator name is required.' };
  }
  if (data.target !== undefined && (isNaN(data.target) || data.target < 0)) {
    return { valid: false, error: 'Target value must be non-negative.' };
  }
  if (data.currentValue !== undefined && (isNaN(data.currentValue) || data.currentValue < 0)) {
    return { valid: false, error: 'Current value must be non-negative.' };
  }
  return { valid: true };
}

