const RAW_BASE_URL =
  process.env.NEXT_PUBLIC_MINDAXIS_API_BASE_URL || 'https://api.mindaxissoftware.com/api';

export const MINDAXIS_CONFIG = {
  baseUrl: RAW_BASE_URL.replace(/\/+$/, ''),
  companyCode: process.env.NEXT_PUBLIC_MINDAXIS_COMPANY_CODE || 'CMP#155',
  endpoints: {
    websiteEnquiries: '/website-enquiries',
    whatsappEnquiries: '/whatsapp-enquiries',
    websiteInteractions: '/website-interactions',
  },
  defaultTimeoutMs: 15000,
};

const lastTrackedAt = new Map();
const TRACK_DEBOUNCE_MS = 600;

/**
 * Constructs a full MindAxis CRM endpoint URL without duplicating /api segments.
 */
export function buildEndpointUrl(endpoint) {
  const normalizedPath = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  return `${MINDAXIS_CONFIG.baseUrl}${normalizedPath}`;
}

/**
 * Formats an extra field value into a readable string, returning null when empty.
 */
function formatExtraValue(value) {
  if (value === undefined || value === null) return null;
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'number') return Number.isFinite(value) ? String(value) : null;
  if (Array.isArray(value)) {
    const items = value.map((item) => formatExtraValue(item)).filter(Boolean);
    return items.length > 0 ? items.join(', ') : null;
  }
  const trimmed = String(value).trim();
  return trimmed.length > 0 ? trimmed : null;
}

/**
 * Combines the primary enquiry message and additional form fields into readable key-value lines.
 */
export function buildEnquiryMessage({ message = '', extraFields = [] } = {}) {
  const lines = [];
  const trimmedMessage = String(message ?? '').trim();

  if (trimmedMessage) {
    lines.push(`Message: ${trimmedMessage}`);
  }

  for (const field of extraFields) {
    if (!field || !field.label) continue;
    const formattedValue = formatExtraValue(field.value);
    if (formattedValue !== null) {
      lines.push(`${field.label}: ${formattedValue}`);
    }
  }

  return lines.join('\n');
}

/**
 * Sends a single JSON POST request to the MindAxis CRM API with timeout handling.
 */
async function postToMindAxis(endpoint, payload, { timeoutMs = MINDAXIS_CONFIG.defaultTimeoutMs, keepalive = false } = {}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(buildEndpointUrl(endpoint), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      keepalive,
    });

    const contentType = response.headers.get('content-type') || '';
    let responseData = null;

    if (contentType.includes('application/json')) {
      responseData = await response.json().catch(() => null);
    } else {
      const text = await response.text().catch(() => '');
      responseData = text ? { message: text } : null;
    }

    if (!response.ok) {
      const serverMessage =
        responseData?.message ||
        responseData?.title ||
        `Request failed with status ${response.status}`;
      throw new Error(serverMessage);
    }

    return responseData || { success: true };
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.');
    }
    throw err;
  } finally {
    clearTimeout(timeoutId);
  }
}

/**
 * Submits a contact or enquiry form payload to MindAxis CRM /website-enquiries.
 */
export async function submitWebsiteEnquiry({ name, phoneNumber, email, message, extraFields = [] }) {
  const formattedMessage = buildEnquiryMessage({ message, extraFields });
  const payload = {
    companyCode: MINDAXIS_CONFIG.companyCode,
    name: String(name ?? '').trim(),
    phoneNumber: String(phoneNumber ?? '').trim(),
    email: String(email ?? '').trim(),
    message: formattedMessage || 'Website Enquiry',
  };

  return postToMindAxis(MINDAXIS_CONFIG.endpoints.websiteEnquiries, payload);
}

/**
 * Submits a WhatsApp enquiry modal payload to MindAxis CRM /whatsapp-enquiries.
 */
export async function submitWhatsAppEnquiry({ name, phoneNumber, service }) {
  const payload = {
    companyCode: MINDAXIS_CONFIG.companyCode,
    name: String(name ?? '').trim(),
    phoneNumber: String(phoneNumber ?? '').trim(),
    service: String(service ?? '').trim(),
  };

  return postToMindAxis(MINDAXIS_CONFIG.endpoints.whatsappEnquiries, payload);
}

/**
 * Tracks supported user interactions (WhatsAppClick, CallClick, EmailClick) without blocking navigation.
 */
export function trackWebsiteInteraction(interactionType) {
  if (!interactionType) return;

  const now = Date.now();
  const previous = lastTrackedAt.get(interactionType) || 0;
  if (now - previous < TRACK_DEBOUNCE_MS) {
    return;
  }
  lastTrackedAt.set(interactionType, now);

  const payload = {
    companyCode: MINDAXIS_CONFIG.companyCode,
    interactionType,
  };

  postToMindAxis(MINDAXIS_CONFIG.endpoints.websiteInteractions, payload, {
    timeoutMs: 8000,
    keepalive: true,
  }).catch(() => {
    // Non-blocking analytics tracking: never interrupt user navigation.
  });
}
