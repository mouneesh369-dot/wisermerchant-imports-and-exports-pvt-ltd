// CONFIGURATION
const SUPABASE_URL = 'https://curqaoiidxgaogwvkwsf.supabase.co';
const SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN1cnFhb2lpZHhnYW9nd3Zrd3NmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODUzOTI3MTMsImV4cCI6MjEwMDk2ODcxM30.kur1LucmzDG7Rdt4SOfGMYD6bqVvx6rc0JFmkPqWwyk';

// AUTHORITATIVE COMPANY & GST COMPLIANCE CONFIGURATION
const COMPANY_CONFIG = Object.freeze({
    name: 'Wiser Merchant Imports And Exports Pvt. Ltd.',
    shortName: 'Wiser Merchant',
    logo: 'logo.png',
    gstin: '36AADCW8579J1ZJ',
    stateCode: '36',
    stateName: 'Telangana',
    address: '8-2-57/58, Sri Nagar Colony, Punjagutta, Hyderabad - 500082',
    addressLines: [
        'Wiser Merchant Imports And Exports Pvt. Ltd.',
        '8-2-57/58, Sri Nagar Colony, Punjagutta,',
        'Hyderabad - 500082'
    ],
    defaultBillNote: 'Thank you for choosing **Wiser Merchant Imports And Exports Pvt. Ltd.** We sincerely appreciate your trust and business. For any questions regarding this invoice, please feel free to contact us.'
});
window.COMPANY_CONFIG = COMPANY_CONFIG;

// INDIAN GST STATE CODES (36 = Telangana)
const GST_STATE_CODES = Object.freeze({
    '01': 'Jammu & Kashmir',
    '02': 'Himachal Pradesh',
    '03': 'Punjab',
    '04': 'Chandigarh',
    '05': 'Uttarakhand',
    '06': 'Haryana',
    '07': 'Delhi',
    '08': 'Rajasthan',
    '09': 'Uttar Pradesh',
    '10': 'Bihar',
    '11': 'Sikkim',
    '12': 'Arunachal Pradesh',
    '13': 'Nagaland',
    '14': 'Manipur',
    '15': 'Mizoram',
    '16': 'Tripura',
    '17': 'Meghalaya',
    '18': 'Assam',
    '19': 'West Bengal',
    '20': 'Jharkhand',
    '21': 'Odisha',
    '22': 'Chhattisgarh',
    '23': 'Madhya Pradesh',
    '24': 'Gujarat',
    '25': 'Daman & Diu',
    '26': 'Dadra & Nagar Haveli and Daman & Diu',
    '27': 'Maharashtra',
    '28': 'Andhra Pradesh (Old)',
    '29': 'Karnataka',
    '30': 'Goa',
    '31': 'Lakshadweep',
    '32': 'Kerala',
    '33': 'Tamil Nadu',
    '34': 'Puducherry',
    '35': 'Andaman & Nicobar Islands',
    '36': 'Telangana',
    '37': 'Andhra Pradesh',
    '38': 'Ladakh',
    '97': 'Other Territory',
    '99': 'Centre Jurisdiction'
});
window.GST_STATE_CODES = GST_STATE_CODES;

function extractStateCodeFromGstin(gstin) {
    const clean = String(gstin || '').trim().toUpperCase();
    if (/^\d{2}/.test(clean)) {
        const code = clean.slice(0, 2);
        if (GST_STATE_CODES[code]) return code;
    }
    return '';
}

function resolveGstSupplyInfo(customerGstin, explicitStateCode) {
    const gstinCode = extractStateCodeFromGstin(customerGstin);
    const fallbackCode = (explicitStateCode && GST_STATE_CODES[explicitStateCode]) ? explicitStateCode : COMPANY_CONFIG.stateCode;
    const placeOfSupplyCode = gstinCode || fallbackCode;
    const placeOfSupplyName = GST_STATE_CODES[placeOfSupplyCode] || COMPANY_CONFIG.stateName;
    const isInterState = placeOfSupplyCode !== COMPANY_CONFIG.stateCode;
    return {
        supplierGstin: COMPANY_CONFIG.gstin,
        supplierStateCode: COMPANY_CONFIG.stateCode,
        supplierStateName: COMPANY_CONFIG.stateName,
        placeOfSupplyCode,
        placeOfSupplyName,
        placeOfSupplyLabel: `${placeOfSupplyCode} - ${placeOfSupplyName}`,
        isInterState,
        taxType: isInterState ? 'IGST' : 'CGST_SGST',
        derivedFromGstin: Boolean(gstinCode)
    };
}

function sanitizeCompanyText(text) {
    if (!text) return COMPANY_CONFIG.defaultBillNote;
    return String(text)
        .replace(/PS\s*MART/gi, COMPANY_CONFIG.name)
        .replace(/PSMART/gi, COMPANY_CONFIG.name)
        .replace(/Na\s*Dukan/gi, COMPANY_CONFIG.name)
        .replace(/wisermerchant/gi, COMPANY_CONFIG.name)
        .replace(/Pvt\.\s*Ltd\.(\*\*|\s)*\./g, 'Pvt. Ltd.$1');
}

function sanitizeDisplayName(name) {
    const raw = String(name || '').trim();
    if (!raw || /ps\s*mart|psmart|na\s*dukan|wisermerchant/i.test(raw)) {
        return COMPANY_CONFIG.name;
    }
    return raw;
}

window.extractStateCodeFromGstin = extractStateCodeFromGstin;
window.resolveGstSupplyInfo = resolveGstSupplyInfo;
window.sanitizeCompanyText = sanitizeCompanyText;
window.sanitizeDisplayName = sanitizeDisplayName;

// Initialize Supabase Client globally
// Note: We use 'var' to ensure it attaches to the window object and is accessible everywhere.

if (typeof window.supabase === 'undefined') {
    alert("Critical Error: Database library failed to load.");
} else {
    // 0. Preserve The Factory
    window.SupabaseFactory = window.supabase;

    // 1. Create Client
    const _supabaseClient = window.SupabaseFactory.createClient(SUPABASE_URL, SUPABASE_KEY);

    // 2. Expose as global 'supabase' variable
    window.supabase = _supabaseClient;

    // Also assign to 'supabase' for good measure in this script scope
    var supabase = _supabaseClient;
}
