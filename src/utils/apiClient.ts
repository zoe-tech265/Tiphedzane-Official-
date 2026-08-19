/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * Centralized API Client helper for TICOSO application.
 * Automatically injects JWT authorization headers, parses JSON responses,
 * and provides robust error catching so components never throw unhandled exceptions.
 */

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
  result?: any;
  text?: string;
  status?: number;
  results?: number;
}

export async function apiFetch<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<ApiResponse<T>> {
  try {
    const token = localStorage.getItem('ticoso_jwt_token');
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string> || {}),
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    // Do not override Content-Type if uploading FormData
    if (options.body instanceof FormData) {
      delete headers['Content-Type'];
    }

    const response = await fetch(endpoint, {
      ...options,
      headers,
    });

    const contentType = response.headers.get('content-type');
    let body: any = null;

    if (contentType && contentType.includes('application/json')) {
      body = await response.json();
    } else {
      const text = await response.text();
      body = { message: text };
    }

    if (!response.ok) {
      const errorMsg =
        body?.message ||
        body?.error ||
        `Request failed with status ${response.status}`;
      return {
        success: false,
        message: errorMsg,
        status: response.status,
        data: body?.data ?? null,
      };
    }

    return {
      success: true,
      data: body?.data ?? body,
      results: body?.results ?? (Array.isArray(body?.data) ? body.data.length : undefined),
      message: body?.message || 'Success',
      status: response.status,
    };
  } catch (error: any) {
    console.warn(`[apiFetch] Network/Execution Error for ${endpoint}:`, error?.message || error);
    return {
      success: false,
      message: error?.message || 'Network error occurred. Please check your connection.',
      status: 0,
    };
  }
}
