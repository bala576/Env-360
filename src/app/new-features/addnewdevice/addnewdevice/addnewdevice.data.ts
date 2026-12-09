import { DropdownOption } from '../../../shared/dropdown/dropdown';

export type StepId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type MapView = 'floor' | 'satellite' | 'hybrid';
export type RuleCondition = 'Above / Below' | 'Above' | 'Below';

export interface WizardStep {
  id: StepId;
  title: string;
  subtitle: string;
}

export interface ConnectionType {
  value: string;
  label: string;
  icon: string;
}

export interface SensorParameter {
  key: string;
  label: string;
  unit: string;
  icon: string;
  tone: string;
  sampling: string;
  averaging: string;
  enabled: boolean;
  value: number;
  delta: string;
  trend: 'up' | 'down';
}

export interface AdvancedSetting {
  key: string;
  label: string;
  hint: string;
  on: boolean;
}

export interface ProcessingOption {
  key: string;
  label: string;
  hint: string;
  on: boolean;
}

export interface CustomField {
  field: string;
  value: string;
  description: string;
}

export interface TagOption {
  label: string;
  tone: string;
}

export interface AlarmThreshold {
  key: string;
  parameter: string;
  unit: string;
  icon: string;
  tone: string;
  condition: RuleCondition;
  warnHigh: number | null;
  warnLow: number | null;
  critHigh: number | null;
  critLow: number | null;
  hysteresis: number | null;
  duration: string;
  enabled: boolean;
  // Added with "Add Parameter Rule" rather than from an enabled sensor parameter
  manual?: boolean;
}

export interface Recipient {
  id: string;
  name: string;
  type: 'User' | 'Group' | 'Role';
  email: boolean;
  sms: boolean;
  app: boolean;
  selected?: boolean;
}

export interface EscalationLevel {
  after: string;
  recipient: string;
}

export interface NotifyChannel {
  key: string;
  label: string;
  icon: string;
  on: boolean;
}

export interface AttachedFile {
  id: number;
  name: string;
  sizeKb: number;
  kind: 'image' | 'doc';
  // Object URL for uploaded files, data URL for the demo images
  url?: string;
  description: string;
  uploadedOn: string;
  uploadedBy: string;
  capturedOn?: string;
  tags?: string[];
  docType?: string;
  version?: string;
}

export interface FloorRoom {
  id: string;
  label: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

export const ADD_STEPS: WizardStep[] = [
  { id: 1, title: 'Basic Information', subtitle: 'Device details and type' },
  { id: 2, title: 'Location & Assignment', subtitle: 'Site, space and map location' },
  { id: 3, title: 'Connectivity', subtitle: 'Gateway, network and protocol' },
  { id: 4, title: 'Sensor Configuration', subtitle: 'Parameters and readings' },
  { id: 5, title: 'Tags & Metadata', subtitle: 'Classification and attributes' },
  { id: 6, title: 'Alarm & Notification', subtitle: 'Thresholds and alerts' },
  { id: 7, title: 'Images & Documents', subtitle: 'Photos, manuals and files' },
  { id: 8, title: 'Review & Confirm', subtitle: 'Verify details and add device' },
];

const opts = (labels: string[]): DropdownOption[] => labels.map(l => ({ label: l, value: l }));

// ---------- Basic information ----------
export const DEVICE_TYPES = opts(['Temperature Sensor', 'Humidity Sensor', 'Air Quality Sensor', 'Occupancy Sensor', 'Energy Meter', 'Water Leak Sensor', 'Gateway']);
export const CATEGORIES = opts(['Data Centre', 'HVAC', 'Indoor Air Quality', 'Energy', 'Water', 'Security', 'Parking']);
export const MANUFACTURERS = opts(['Milesight', 'Siemens', 'Honeywell', 'Schneider Electric', 'Bosch', 'Elsys']);
export const MODELS = opts(['EM300-TH', 'EM300-SLD', 'AM307', 'VS121', 'UC300', 'WS101']);
export const STATUS_OPTIONS: DropdownOption[] = [
  { label: 'Online', value: 'online' },
  { label: 'Offline', value: 'offline' },
  { label: 'Maintenance', value: 'maintenance' },
  { label: 'Inactive', value: 'inactive' },
];
export const OWNERSHIP = opts(['Company Owned', 'Leased', 'Vendor Managed', 'Customer Owned']);

export const QUICK_TIPS = [
  'Give a unique and meaningful device name.',
  'Select the correct device type and category.',
  'You can configure location, connectivity and sensor parameters in the next steps.',
  'Add images and documents for easy reference.',
];

export const USE_CASES: Record<string, { label: string; tone: string }[]> = {
  'Temperature Sensor': [
    { label: 'Temperature', tone: 'violet' },
    { label: 'Humidity', tone: 'blue' },
    { label: 'Environment Monitoring', tone: 'green' },
  ],
  'Humidity Sensor': [{ label: 'Humidity', tone: 'blue' }, { label: 'Comfort', tone: 'green' }],
  'Air Quality Sensor': [{ label: 'CO2', tone: 'violet' }, { label: 'TVOC', tone: 'blue' }, { label: 'IAQ', tone: 'green' }],
  'Occupancy Sensor': [{ label: 'People Counting', tone: 'violet' }, { label: 'Space Utilisation', tone: 'green' }],
  'Energy Meter': [{ label: 'Power', tone: 'violet' }, { label: 'Consumption', tone: 'blue' }],
  'Water Leak Sensor': [{ label: 'Leak Detection', tone: 'blue' }, { label: 'Facility Safety', tone: 'green' }],
  Gateway: [{ label: 'LoRaWAN', tone: 'violet' }, { label: 'Backhaul', tone: 'blue' }],
};

// ---------- Location ----------
export const SITES = opts(['Dubai Mall', 'Mall of the Emirates', 'Dubai Marina Mall', 'City Centre Deira']);
export const BUILDINGS = opts(['Main Building', 'East Wing', 'West Wing', 'Car Park']);
export const FLOORS: DropdownOption[] = [
  { label: 'Roof', value: 'Roof' },
  { label: 'Level 2', value: 'L2' },
  { label: 'Level 1', value: 'L1' },
  { label: 'Ground Floor', value: 'GF' },
  { label: 'Basement 1', value: 'B1' },
];
export const MOUNTING = opts(['Wall Mounted', 'Ceiling Mounted', 'Rack Mounted', 'Floor Standing', 'Pipe Mounted']);
export const ORIENTATION = opts(['Facing North', 'Facing East', 'Facing South', 'Facing West', 'Facing Down']);
export const TEAMS = opts(['IT Infrastructure Team', 'Facilities Team', 'Security Team', 'Energy Team']);
export const ASSETS = ['Rack A-01', 'Rack A-02', 'CRAC Unit 1', 'UPS-02', 'AHU-L1-03', 'Chiller CH-02'];

export const FLOOR_ROOMS: FloorRoom[] = [
  { id: 'meeting', label: 'Meeting Room', x: 20, y: 10, w: 190, h: 120 },
  { id: 'server', label: 'Server Room 1 (IDF-01)', x: 210, y: 10, w: 140, h: 120 },
  { id: 'idf2', label: 'IDF-02', x: 350, y: 10, w: 90, h: 120 },
  { id: 'office', label: 'Office Area', x: 20, y: 150, w: 130, h: 160 },
  { id: 'corridor', label: 'Corridor', x: 150, y: 150, w: 130, h: 160 },
  { id: 'electrical', label: 'Electrical Room', x: 280, y: 150, w: 160, h: 90 },
  { id: 'storage', label: 'Storage', x: 330, y: 240, w: 110, h: 70 },
];

export const SPACES: DropdownOption[] = FLOOR_ROOMS.map(r => ({ label: r.label, value: r.id }));

// ---------- Connectivity ----------
export const CONNECTION_TYPES: ConnectionType[] = [
  { value: 'Ethernet', label: 'Ethernet', icon: 'ethernet' },
  { value: 'Wi-Fi', label: 'Wi-Fi', icon: 'wifi' },
  { value: 'Cellular', label: 'Cellular (4G/5G)', icon: 'cellular' },
  { value: 'LoRaWAN', label: 'LoRaWAN', icon: 'lora' },
  { value: 'RS485', label: 'RS485 (Modbus)', icon: 'rs485' },
  { value: 'Zigbee', label: 'Zigbee', icon: 'zigbee' },
  { value: 'Bluetooth', label: 'Bluetooth (BLE)', icon: 'bluetooth' },
  { value: 'Other', label: 'Other', icon: 'more' },
];
export const PROTOCOLS = opts(['MQTT', 'HTTP(S)', 'CoAP', 'Modbus TCP', 'BACnet/IP', 'LwM2M']);
export const TRANSPORTS = opts(['TCP', 'WebSocket', 'UDP']);
export const QOS: DropdownOption[] = [
  { label: 'QoS 0', value: 0 },
  { label: 'QoS 1', value: 1 },
  { label: 'QoS 2', value: 2 },
];

export const advancedDefaults = (): AdvancedSetting[] => [
  { key: 'tls', label: 'Enable TLS/SSL', hint: 'Encrypt traffic between device and broker', on: false },
  { key: 'cert', label: 'Use Custom Certificate', hint: 'Authenticate with a client certificate', on: false },
  { key: 'keepAlive', label: 'Enable Keep Alive', hint: 'Ping the broker to keep the session open', on: true },
  { key: 'retained', label: 'Enable Retained Messages', hint: 'Broker keeps the last message per topic', on: false },
  { key: 'lastWill', label: 'Enable Last Will Message', hint: 'Publish an offline message if the device drops', on: false },
  { key: 'compression', label: 'Data Compression', hint: 'Compress payloads before sending', on: false },
];

// ---------- Sensor configuration ----------
export const INTERVALS = opts(['30 sec', '1 min', '5 min', '15 min', '30 min', '1 hour']);
export const LONG_INTERVALS = opts(['30 seconds', '1 minute', '5 minutes', '15 minutes', '30 minutes', '1 hour']);
export const DATA_FORMATS = opts(['Raw + Processed', 'Raw only', 'Processed only']);
export const DECIMALS: DropdownOption[] = [0, 1, 2, 3, 4].map(n => ({ label: String(n), value: n }));
export const OUT_OF_RANGE = opts(['Generate Alarm', 'Discard Reading', 'Flag Only']);
export const INVALID_HANDLING = opts(['Mark as Invalid', 'Discard', 'Use Last Valid Value']);
export const PREVIEW_RANGES = opts(['Last 1 Hour', 'Last 24 Hours', 'Last 7 Days']);

export const parameterDefaults = (): SensorParameter[] => [
  { key: 'temp', label: 'Temperature', unit: '°C', icon: 'thermo', tone: 'pink', sampling: '1 min', averaging: '1 min', enabled: true, value: 23.4, delta: '-0.3°', trend: 'down' },
  { key: 'hum', label: 'Humidity', unit: '%RH', icon: 'drop', tone: 'blue', sampling: '1 min', averaging: '1 min', enabled: true, value: 45.2, delta: '+1.1%', trend: 'up' },
  { key: 'light', label: 'Ambient Light', unit: 'lux', icon: 'sun', tone: 'amber', sampling: '5 min', averaging: '5 min', enabled: true, value: 320, delta: '+5%', trend: 'up' },
  { key: 'pressure', label: 'Air Pressure', unit: 'hPa', icon: 'gauge', tone: 'green', sampling: '5 min', averaging: '5 min', enabled: false, value: 1013, delta: '+0.2', trend: 'up' },
];

// Extra parameters offered by "Add Parameter", in order
export const EXTRA_PARAMETERS: SensorParameter[] = [
  { key: 'co2', label: 'CO2', unit: 'ppm', icon: 'cloud', tone: 'violet', sampling: '5 min', averaging: '5 min', enabled: true, value: 612, delta: '+12', trend: 'up' },
  { key: 'battery', label: 'Battery', unit: '%', icon: 'battery', tone: 'green', sampling: '1 hour', averaging: '1 hour', enabled: true, value: 96, delta: '-1%', trend: 'down' },
];

export const processingDefaults = (): ProcessingOption[] => [
  { key: 'calibration', label: 'Apply Calibration', hint: 'Apply the calibration offset to every reading', on: true },
  { key: 'outlier', label: 'Outlier Detection', hint: 'Flag readings that deviate sharply from recent values', on: true },
  { key: 'smoothing', label: 'Smoothing Filter', hint: 'Smooth noisy readings with the moving average', on: false },
  { key: 'trend', label: 'Trend Analysis', hint: 'Compute hourly and daily trends', on: true },
];

// 24 hourly temperature samples for the preview chart
export const TEMP_SERIES = [19.2, 19.0, 18.8, 18.9, 18.7, 18.6, 19.1, 20.4, 21.8, 22.9, 23.6, 23.9, 24.1, 23.8, 23.4, 22.6, 22.1, 22.4, 23.0, 23.5, 23.9, 23.6, 23.1, 22.4];

// ---------- Tags & metadata ----------
export const TAG_SUGGESTIONS: TagOption[] = [
  { label: 'Temperature', tone: 'violet' },
  { label: 'Humidity', tone: 'gray' },
  { label: 'Air Quality', tone: 'gray' },
  { label: 'Environmental', tone: 'pink' },
  { label: 'Data Centre', tone: 'blue' },
  { label: 'Indoor', tone: 'blue' },
  { label: 'Critical', tone: 'red' },
  { label: 'Energy', tone: 'amber' },
  { label: 'HVAC', tone: 'gray' },
  { label: 'Server Room', tone: 'green' },
  { label: 'Floor 1', tone: 'gray' },
  { label: 'Main Building', tone: 'gray' },
];
// Cycled through for tags created by hand
export const CUSTOM_TAG_TONES = ['violet', 'blue', 'green', 'pink', 'amber'];
export const ASSET_CATEGORIES = opts(['Environmental Sensor', 'Energy Sensor', 'Safety Sensor', 'Network Device', 'Gateway']);
export const FUNCTIONS = opts(['Temperature Monitoring', 'Humidity Monitoring', 'Air Quality Monitoring', 'Energy Metering', 'Leak Detection', 'Occupancy Tracking']);
export const DEPARTMENTS = opts(['IT Infrastructure', 'Facilities', 'Security', 'Energy Management', 'Operations']);
export const COST_CENTERS = opts(['IT-DC-01', 'IT-DC-02', 'FAC-01', 'SEC-01', 'ENG-01']);

// ---------- Alarms ----------
export const CONDITIONS = opts(['Above / Below', 'Above', 'Below']);
export const DURATIONS = opts(['Instant', '1 min', '5 min', '10 min', '15 min', '30 min']);
export const NOTIFY_AFTER = opts(['5 minutes', '10 minutes', '15 minutes', '30 minutes', '60 minutes', '2 hours']);
export const ALARM_LEVELS = opts(['Warning', 'Critical']);

type RulePreset = Pick<AlarmThreshold, 'condition' | 'warnHigh' | 'warnLow' | 'critHigh' | 'critLow' | 'hysteresis' | 'duration'>;

export const THRESHOLD_PRESETS: Record<string, RulePreset> = {
  Temperature: { condition: 'Above / Below', warnHigh: 28, warnLow: 18, critHigh: 32, critLow: 16, hysteresis: 1, duration: '5 min' },
  Humidity: { condition: 'Above / Below', warnHigh: 70, warnLow: 30, critHigh: 80, critLow: 20, hysteresis: 5, duration: '10 min' },
  'Ambient Light': { condition: 'Above', warnHigh: 500, warnLow: null, critHigh: 1000, critLow: null, hysteresis: 50, duration: '5 min' },
  'Air Pressure': { condition: 'Above / Below', warnHigh: 1030, warnLow: 990, critHigh: 1050, critLow: 970, hysteresis: 2, duration: '10 min' },
  'Air Quality': { condition: 'Above', warnHigh: 100, warnLow: null, critHigh: 150, critLow: null, hysteresis: 10, duration: '10 min' },
  CO2: { condition: 'Above', warnHigh: 1000, warnLow: null, critHigh: 1500, critLow: null, hysteresis: 50, duration: '5 min' },
  Battery: { condition: 'Below', warnHigh: null, warnLow: 20, critHigh: null, critLow: 10, hysteresis: 2, duration: 'Instant' },
};

// Offered by "Add Parameter Rule" when no matching sensor parameter is enabled
export const RULE_EXTRAS: Pick<AlarmThreshold, 'key' | 'parameter' | 'unit' | 'icon' | 'tone'>[] = [
  { key: 'aqi', parameter: 'Air Quality', unit: 'AQI', icon: 'leaf', tone: 'green' },
  { key: 'co2', parameter: 'CO2', unit: 'ppm', icon: 'cloud', tone: 'violet' },
  { key: 'battery', parameter: 'Battery', unit: '%', icon: 'battery', tone: 'green' },
  { key: 'pressure', parameter: 'Air Pressure', unit: 'hPa', icon: 'gauge', tone: 'blue' },
];

export const DIRECTORY: Recipient[] = [
  { id: 'fm', name: 'Facility Management Team', type: 'Group', email: true, sms: true, app: true },
  { id: 'itops', name: 'IT Operations', type: 'Group', email: true, sms: true, app: true },
  { id: 'bm', name: 'Building Manager', type: 'User', email: true, sms: true, app: false },
  { id: 'noc', name: 'NOC Team', type: 'Group', email: true, sms: true, app: true },
  { id: 'sec', name: 'Security Team', type: 'Group', email: true, sms: false, app: true },
  { id: 'energy', name: 'Energy Manager', type: 'User', email: true, sms: false, app: true },
  { id: 'admin', name: 'Site Administrator', type: 'Role', email: true, sms: false, app: false },
  { id: 'oncall', name: 'On-call Engineer', type: 'Role', email: false, sms: true, app: true },
];

export const TEMPLATE_VARIABLES = ['{device_name}', '{site_name}', '{space_name}', '{parameter}', '{current_value}', '{unit}', '{alarm_level}', '{timestamp}'];

export const DEFAULT_TEMPLATE = {
  subject: '[{device_name}] - [{parameter}] Alarm',
  message: [
    'Device: {device_name}',
    'Location: {site_name} > {space_name}',
    'Parameter: {parameter}',
    'Current Value: {current_value} {unit}',
    'Alarm Level: {alarm_level}',
    'Time: {timestamp}',
  ].join('\n'),
};

export const channelDefaults = (): NotifyChannel[] => [
  { key: 'email', label: 'Email', icon: 'mail', on: true },
  { key: 'sms', label: 'SMS', icon: 'phone', on: true },
  { key: 'app', label: 'Mobile App', icon: 'bell', on: true },
  { key: 'webhook', label: 'Webhook', icon: 'webhook', on: false },
];

// ---------- Files ----------
export const ACCEPTED_IMAGES = ['.png', '.jpg', '.jpeg', '.gif', '.webp'];
export const ACCEPTED_DOCS = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.csv', '.txt'];
export const MAX_FILE_BYTES = 10 * 1024 * 1024;
export const CURRENT_USER = 'Admin User';
export const DOC_TYPES = opts(['Datasheet', 'User Manual', 'Installation Guide', 'Certificate', 'Calibration Report', 'Warranty', 'Other']);

// Picks a document type from words in the file name
export const DOC_TYPE_HINTS: [RegExp, string][] = [
  [/datasheet|spec/i, 'Datasheet'],
  [/manual|guide.*user|user/i, 'User Manual'],
  [/install/i, 'Installation Guide'],
  [/cert|compliance/i, 'Certificate'],
  [/calib/i, 'Calibration Report'],
  [/warrant/i, 'Warranty'],
];

// Simple sensor illustration so the demo photos render without image assets
const sensorPhoto = (bg: string, body: string, variant: 'front' | 'side' | 'wall' | 'open'): string => {
  const grille = [0, 1, 2, 3, 4, 5].map(i => `<rect x="70" y="${52 + i * 10}" width="60" height="4" rx="2" fill="#9ca3af"/>`).join('');
  const shapes = {
    front: `<rect x="58" y="34" width="84" height="110" rx="12" fill="${body}"/>${grille}<rect x="96" y="144" width="8" height="18" fill="#d1d5db"/>`,
    side: `<path d="M72 34h48l14 10v100l-14 10H72z" fill="${body}"/><path d="M120 34l14 10v100l-14 10z" fill="#e5e7eb"/>${grille}`,
    wall: `<rect x="0" y="0" width="200" height="40" fill="#d6d3cf"/><rect x="40" y="0" width="12" height="160" fill="#4b5563"/><rect x="76" y="58" width="54" height="72" rx="8" fill="${body}"/><rect x="100" y="130" width="6" height="14" fill="#d1d5db"/>`,
    open: `<rect x="40" y="26" width="120" height="124" rx="10" fill="#374151"/><rect x="56" y="44" width="88" height="56" rx="4" fill="#9ca3af"/><rect x="66" y="54" width="30" height="16" fill="#4b5563"/><path d="M60 110c20 18 40-8 80 16" stroke="#f97316" stroke-width="4" fill="none"/><path d="M60 120c30 12 50-10 80 10" stroke="#3b82f6" stroke-width="4" fill="none"/>`,
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 170"><rect width="200" height="170" fill="${bg}"/>${shapes[variant]}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
};

export const DEMO_IMAGES: AttachedFile[] = [
  { id: 11, name: 'device_front.jpg', sizeKb: 2150, kind: 'image', url: sensorPhoto('#eceef1', '#ffffff', 'front'), description: 'Front view of the temperature and humidity sensor.', capturedOn: '2025-05-21', uploadedOn: '2025-05-21', uploadedBy: CURRENT_USER, tags: ['Front View', 'Sensor'] },
  { id: 12, name: 'device_side.jpg', sizeKb: 1843, kind: 'image', url: sensorPhoto('#e7e9ec', '#f9fafb', 'side'), description: 'Side profile showing the mounting bracket.', capturedOn: '2025-05-21', uploadedOn: '2025-05-21', uploadedBy: CURRENT_USER, tags: ['Side View'] },
  { id: 13, name: 'installation.jpg', sizeKb: 3277, kind: 'image', url: sensorPhoto('#c9c5bf', '#ffffff', 'wall'), description: 'Sensor installed on the server room wall.', capturedOn: '2025-05-21', uploadedOn: '2025-05-21', uploadedBy: CURRENT_USER, tags: ['Installation'] },
  { id: 14, name: 'wiring.jpg', sizeKb: 2662, kind: 'image', url: sensorPhoto('#1f2937', '#374151', 'open'), description: 'Internal wiring and battery compartment.', capturedOn: '2025-05-21', uploadedOn: '2025-05-21', uploadedBy: CURRENT_USER, tags: ['Wiring'] },
];

const demoDoc = (id: number, name: string, sizeKb: number, docType: string, description: string, version: string): AttachedFile =>
  ({ id, name, sizeKb, kind: 'doc', docType, description, version, uploadedOn: '2025-05-21', uploadedBy: CURRENT_USER });

export const DEMO_DOCS: AttachedFile[] = [
  demoDoc(1, 'datasheet.pdf', 640, 'Datasheet', 'Product datasheet', 'v1.0'),
  demoDoc(2, 'user_manual.pdf', 2480, 'User Manual', 'Installation and user manual', 'v2.1'),
  demoDoc(3, 'installation_guide.pdf', 1320, 'Installation Guide', 'Step by step installation guide', 'v1.2'),
  demoDoc(4, 'compliance_certificate.pdf', 410, 'Certificate', 'CE compliance certificate', 'v1.0'),
  demoDoc(5, 'calibration_report.xlsx', 96, 'Calibration Report', 'Factory calibration report', 'v1.0'),
];

export const ADD_ICONS: Record<string, string[]> = {
  back: ['M19 12H5', 'M12 19l-7-7 7-7'],
  close: ['M18 6L6 18', 'M6 6l12 12'],
  check: ['M20 6L9 17l-5-5'],
  arrow: ['M5 12h14', 'M12 5l7 7-7 7'],
  doc: ['M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z', 'M14 2v6h6', 'M8 13h8', 'M8 17h5'],
  eye: ['M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z', 'M12 15a3 3 0 100-6 3 3 0 000 6z'],
  eyeOff: ['M17.9 17.9A10 10 0 0112 20c-7 0-11-8-11-8a18 18 0 015.1-5.9', 'M9.9 4.2A9 9 0 0112 4c7 0 11 8 11 8a18 18 0 01-2.2 3.2', 'M1 1l22 22'],
  bulb: ['M9 18h6', 'M10 22h4', 'M12 2a7 7 0 00-4 12.7V17h8v-2.3A7 7 0 0012 2z'],
  gear: ['M12 15a3 3 0 100-6 3 3 0 000 6z', 'M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z'],
  pin: ['M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z', 'M12 13a3 3 0 100-6 3 3 0 000 6z'],
  building: ['M3 21h18', 'M5 21V5a2 2 0 012-2h6a2 2 0 012 2v16', 'M15 9h2a2 2 0 012 2v10', 'M9 7h2', 'M9 11h2', 'M9 15h2'],
  space: ['M3 3h18v18H3z', 'M3 9h8v12', 'M11 3v6'],
  info: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 16v-4', 'M12 8h.01'],
  upload: ['M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4', 'M17 8l-5-5-5 5', 'M12 3v12'],
  plus: ['M12 5v14', 'M5 12h14'],
  minus: ['M5 12h14'],
  expand: ['M8 3H5a2 2 0 00-2 2v3', 'M21 8V5a2 2 0 00-2-2h-3', 'M3 16v3a2 2 0 002 2h3', 'M16 21h3a2 2 0 002-2v-3'],
  users: ['M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2', 'M9 11a4 4 0 100-8 4 4 0 000 8z', 'M23 21v-2a4 4 0 00-3-3.9', 'M16 3.1a4 4 0 010 7.8'],
  search: ['M11 19a8 8 0 100-16 8 8 0 000 16z', 'M21 21l-4.35-4.35'],
  share: ['M18 8a3 3 0 100-6 3 3 0 000 6z', 'M6 15a3 3 0 100-6 3 3 0 000 6z', 'M18 22a3 3 0 100-6 3 3 0 000 6z', 'M8.6 13.5l6.8 4', 'M15.4 6.5l-6.8 4'],
  chip: ['M6 4h12a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2z', 'M9 9h6v6H9z', 'M9 1v3', 'M15 1v3', 'M9 20v3', 'M15 20v3'],
  database: ['M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3z', 'M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5', 'M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3'],
  ethernet: ['M10 3h4v4h-4z', 'M3 17h4v4H3z', 'M10 17h4v4h-4z', 'M17 17h4v4h-4z', 'M12 7v5', 'M5 17v-5h14v5'],
  wifi: ['M5 12.6a10 10 0 0114 0', 'M1.4 9a15 15 0 0121.2 0', 'M8.5 16.1a5 5 0 017 0', 'M12 20h.01'],
  cellular: ['M4 20v-3', 'M9 20v-7', 'M14 20V9', 'M19 20V4'],
  lora: ['M12 13a1 1 0 100-2 1 1 0 000 2z', 'M12 13v9', 'M8.5 15.5a5 5 0 010-7', 'M15.5 8.5a5 5 0 010 7', 'M5.6 18.4a9 9 0 010-12.8', 'M18.4 5.6a9 9 0 010 12.8'],
  rs485: ['M4 4h16v6H4z', 'M4 14h16v6H4z', 'M8 7h.01', 'M8 17h.01'],
  zigbee: ['M6 6h12L6 18h12'],
  bluetooth: ['M7 7l10 10-5 5V2l5 5L7 17'],
  more: ['M5 12h.01', 'M12 12h.01', 'M19 12h.01'],
  wifiTest: ['M5 12.6a10 10 0 0114 0', 'M8.5 16.1a5 5 0 017 0', 'M12 20h.01'],
  edit: ['M12 20h9', 'M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z'],
  refresh: ['M23 4v6h-6', 'M1 20v-6h6', 'M3.5 9a9 9 0 0114.9-3.4L23 10', 'M1 14l4.6 4.4A9 9 0 0020.5 15'],
  thermo: ['M14 14.8V4a2 2 0 00-4 0v10.8a4 4 0 104 0z'],
  drop: ['M12 2.7l5.7 5.6a8 8 0 11-11.4 0z'],
  sun: ['M12 17a5 5 0 100-10 5 5 0 000 10z', 'M12 1v2', 'M12 21v2', 'M4.2 4.2l1.4 1.4', 'M18.4 18.4l1.4 1.4', 'M1 12h2', 'M21 12h2', 'M4.2 19.8l1.4-1.4', 'M18.4 5.6l1.4-1.4'],
  gauge: ['M12 22a10 10 0 100-20 10 10 0 000 20z', 'M12 12l4-4', 'M7 16h10'],
  cloud: ['M18 10h-1.3A8 8 0 109 20h9a5 5 0 000-10z'],
  battery: ['M17 6H3a2 2 0 00-2 2v8a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2z', 'M23 13v-2', 'M5 10v4', 'M9 10v4'],
  shield: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z', 'M9 12l2 2 4-4'],
  bars: ['M6 20V10', 'M12 20V4', 'M18 20v-6'],
  tag: ['M20.6 13.4l-7.2 7.2a2 2 0 01-2.8 0L2 12V2h10l8.6 8.6a2 2 0 010 2.8z', 'M7 7h.01'],
  layers: ['M12 2L2 7l10 5 10-5-10-5z', 'M2 17l10 5 10-5', 'M2 12l10 5 10-5'],
  bell: ['M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9', 'M13.7 21a2 2 0 01-3.4 0'],
  mail: ['M4 4h16a2 2 0 012 2v12a2 2 0 01-2 2H4a2 2 0 01-2-2V6a2 2 0 012-2z', 'M22 6l-10 7L2 6'],
  phone: ['M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z', 'M12 18h.01'],
  webhook: ['M10 13a5 5 0 007.5.5l3-3a5 5 0 00-7-7l-1.7 1.7', 'M14 11a5 5 0 00-7.5-.5l-3 3a5 5 0 007 7l1.7-1.7'],
  image: ['M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z', 'M8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z', 'M21 15l-5-5L5 21'],
  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6', 'M10 11v6', 'M14 11v6'],
  cloudUp: ['M16 16l-4-4-4 4', 'M12 12v9', 'M20.4 18.4A5 5 0 0018 9h-1.3A8 8 0 103 16.3'],
  sliders: ['M4 21v-7', 'M4 10V3', 'M12 21v-9', 'M12 8V3', 'M20 21v-5', 'M20 12V3', 'M1 14h6', 'M9 8h6', 'M17 16h6'],
  send: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4z'],
  hierarchy: ['M12 8a3 3 0 100-6 3 3 0 000 6z', 'M5 22a3 3 0 100-6 3 3 0 000 6z', 'M19 22a3 3 0 100-6 3 3 0 000 6z', 'M12 8v4', 'M5 16v-2h14v2'],
  chevron: ['M9 18l6-6-6-6'],
  leaf: ['M11 20A7 7 0 019.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z', 'M2 21c0-3 1.9-5.4 5.1-6'],
  download: ['M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4', 'M7 10l5 5 5-5', 'M12 15V3'],
  dots: ['M12 6h.01', 'M12 12h.01', 'M12 18h.01'],
  calendar: ['M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z', 'M16 2v4', 'M8 2v4', 'M3 10h18'],
  star: ['M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z'],
  clipboard: ['M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2', 'M9 2h6v4H9z', 'M9 14l2 2 4-4'],
};
