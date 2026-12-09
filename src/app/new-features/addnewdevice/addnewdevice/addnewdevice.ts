import { CommonModule } from '@angular/common';
import { Component, OnDestroy, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Breadcrumb, BreadcrumbItem } from '../../../shared/breadcrumb/breadcrumb';
import { Dropdown } from '../../../shared/dropdown/dropdown';
import {
  ACCEPTED_DOCS,
  ACCEPTED_IMAGES,
  ADD_ICONS,
  ADD_STEPS,
  advancedDefaults,
  ALARM_LEVELS,
  AlarmThreshold,
  ASSET_CATEGORIES,
  ASSETS,
  AttachedFile,
  BUILDINGS,
  CATEGORIES,
  channelDefaults,
  CONDITIONS,
  CONNECTION_TYPES,
  COST_CENTERS,
  CURRENT_USER,
  CUSTOM_TAG_TONES,
  CustomField,
  DATA_FORMATS,
  DECIMALS,
  DEMO_DOCS,
  DEMO_IMAGES,
  DEFAULT_TEMPLATE,
  DEPARTMENTS,
  DEVICE_TYPES,
  DIRECTORY,
  DOC_TYPE_HINTS,
  DOC_TYPES,
  DURATIONS,
  EscalationLevel,
  EXTRA_PARAMETERS,
  FLOOR_ROOMS,
  FloorRoom,
  FLOORS,
  FUNCTIONS,
  INTERVALS,
  INVALID_HANDLING,
  LONG_INTERVALS,
  MANUFACTURERS,
  MapView,
  MAX_FILE_BYTES,
  MODELS,
  MOUNTING,
  NOTIFY_AFTER,
  ORIENTATION,
  OUT_OF_RANGE,
  OWNERSHIP,
  parameterDefaults,
  PREVIEW_RANGES,
  processingDefaults,
  PROTOCOLS,
  QOS,
  QUICK_TIPS,
  Recipient,
  RULE_EXTRAS,
  SensorParameter,
  SITES,
  SPACES,
  STATUS_OPTIONS,
  StepId,
  TAG_SUGGESTIONS,
  TagOption,
  TEAMS,
  TEMPLATE_VARIABLES,
  TEMP_SERIES,
  THRESHOLD_PRESETS,
  TRANSPORTS,
  USE_CASES,
} from './addnewdevice.data';

const TOAST_MS = 2600;
const TEST_DELAY_MS = 1400;
const REFRESH_MS = 700;
const SUBMIT_DELAY_MS = 1200;
const LAST_STEP: StepId = 8;

// Floor plan drawing area, in SVG units
const PLAN_W = 460;
const PLAN_H = 320;
// Demo geo origin of the plan's top-left corner, and degrees per SVG unit
const GEO_ORIGIN = { lat: 25.1985, lng: 55.2755 };
const GEO_SCALE = 0.000006;

const CHART = { w: 320, h: 150, padL: 26, padR: 8, padT: 10, padB: 22, min: 10, max: 30 };

interface MarkerPos {
  x: number;
  y: number;
}

@Component({
  selector: 'app-addnewdevice',
  imports: [CommonModule, FormsModule, Breadcrumb, Dropdown],
  templateUrl: './addnewdevice.html',
  styleUrl: './addnewdevice.css',
})
export class Addnewdevice implements OnDestroy {
  private router = inject(Router);

  readonly breadcrumb: BreadcrumbItem[] = [
    { label: 'Devices & Sensors', route: '/devices' },
    { label: 'Add Device' },
  ];

  icons = ADD_ICONS;
  steps = ADD_STEPS;
  tips = QUICK_TIPS;

  deviceTypes = DEVICE_TYPES;
  categories = CATEGORIES;
  manufacturers = MANUFACTURERS;
  models = MODELS;
  statusOptions = STATUS_OPTIONS;
  ownership = OWNERSHIP;

  sites = SITES;
  buildings = BUILDINGS;
  floors = FLOORS;
  spaces = SPACES;
  mounting = MOUNTING;
  orientation = ORIENTATION;
  teams = TEAMS;
  rooms = FLOOR_ROOMS;
  planLevels = ['Roof', 'L2', 'L1', 'GF', 'B1'];

  connectionTypes = CONNECTION_TYPES;
  protocols = PROTOCOLS;
  transports = TRANSPORTS;
  qos = QOS;

  intervals = INTERVALS;
  longIntervals = LONG_INTERVALS;
  dataFormats = DATA_FORMATS;
  decimals = DECIMALS;
  outOfRange = OUT_OF_RANGE;
  invalidHandling = INVALID_HANDLING;
  previewRanges = PREVIEW_RANGES;

  suggestedTags = TAG_SUGGESTIONS;
  assetCategories = ASSET_CATEGORIES;
  functions = FUNCTIONS;
  departments = DEPARTMENTS;
  costCenters = COST_CENTERS;

  conditions = CONDITIONS;
  durations = DURATIONS;
  notifyAfter = NOTIFY_AFTER;
  alarmLevels = ALARM_LEVELS;
  templateVariables = TEMPLATE_VARIABLES;

  docTypes = DOC_TYPES;
  imageAccept = ACCEPTED_IMAGES.join(',');
  docAccept = ACCEPTED_DOCS.join(',');

  step: StepId = 1;
  // Furthest step reached; the stepper only jumps up to here
  reached: StepId = 1;
  direction: 'forward' | 'back' = 'forward';
  submitted = false;

  // ---------- Step 1: Basic information ----------
  basic = {
    name: 'TEMP-RT-002',
    type: 'Temperature Sensor',
    serial: 'SN-4589210002',
    category: 'Data Centre',
    manufacturer: 'Milesight',
    model: 'EM300-TH',
    firmware: 'v1.2.3',
    description: 'Wireless temperature and humidity sensor for server room monitoring.',
    status: 'online',
    ownership: 'Company Owned',
    installDate: '2025-05-21',
    warrantyExpiry: '2027-05-20',
  };
  readonly descriptionMax = 500;

  // ---------- Step 2: Location ----------
  location = {
    site: 'Dubai Mall',
    building: 'Main Building',
    floor: 'L1',
    space: 'server',
    mode: 'map' as 'map' | 'manual',
    lat: 25.1972,
    lng: 55.2766,
    mounting: 'Wall Mounted',
    height: 2.5,
    orientation: 'Facing North',
    team: 'IT Infrastructure Team',
    asset: '',
  };
  mapView: MapView = 'floor';
  planZoom = 1;
  marker: MarkerPos | null = { x: 280, y: 62 };
  assetQuery = '';
  assetOpen = false;
  planUpload = '';

  // ---------- Step 3: Connectivity ----------
  connection = {
    type: 'Ethernet',
    ipMode: 'dhcp' as 'dhcp' | 'static',
    ip: '192.168.10.25',
    subnet: '255.255.255.0',
    gateway: '192.168.10.1',
    dns: '8.8.8.8',
    protocol: 'MQTT',
    transport: 'TCP',
    broker: 'broker.environment360.com',
    port: 1883,
    clientId: 'ENV360-TEMP-002',
    qos: 1,
    username: 'env360_user',
    password: 'env360-secret-pass',
    keepAlive: 60,
  };
  advanced = advancedDefaults();
  showPassword = false;
  testState: 'idle' | 'testing' | 'ok' | 'fail' = 'ok';
  testedAt: Date | null = new Date();

  // ---------- Step 4: Sensor configuration ----------
  parameters: SensorParameter[] = parameterDefaults();
  reading = {
    sampling: '1 minute',
    reporting: '5 minutes',
    format: 'Raw + Processed',
    decimals: 2,
    offset: 0,
    window: 3,
    min: -20 as number | null,
    max: 60 as number | null,
    outOfRange: 'Generate Alarm',
    invalid: 'Mark as Invalid',
  };
  processing = processingDefaults();
  previewRange = 'Last 24 Hours';
  chartRange = 'Last 24 Hours';
  series = [...TEMP_SERIES];
  hoverIndex: number | null = 14;
  refreshing = false;
  readingsAt = new Date();

  // ---------- Step 5: Tags & metadata ----------
  tags: TagOption[] = TAG_SUGGESTIONS.filter(t => ['Temperature', 'Data Centre', 'Server Room', 'Environmental'].includes(t.label));
  tagInput = '';
  tagMenuOpen = false;
  meta = {
    assetCategory: 'Environmental Sensor',
    function: 'Temperature Monitoring',
    department: 'IT Infrastructure',
    costCenter: 'IT-DC-01',
  };
  customFields: CustomField[] = [
    { field: 'Rack ID', value: 'R-12', description: 'Server rack identifier' },
    { field: 'Installation Date', value: '21/05/2025', description: 'Date of installation' },
    { field: 'Maintenance Vendor', value: 'ABC Facilities', description: 'Responsible vendor' },
    { field: 'Calibration Due Date', value: '21/05/2026', description: 'Next calibration date' },
  ];
  // Row being edited in the custom metadata table, and its unsaved copy
  editingField: number | null = null;
  fieldDraft: CustomField = { field: '', value: '', description: '' };

  // ---------- Step 6: Alarms ----------
  thresholds: AlarmThreshold[] = [];
  activeRule = '';
  channels = channelDefaults();
  recipients: Recipient[] = DIRECTORY.slice(0, 4).map(r => ({ ...r }));
  recipientQuery = '';
  recipientMenuOpen = false;
  escalationOn = true;
  escalationLevels: EscalationLevel[] = [
    { after: '10 minutes', recipient: 'Facility Management Team' },
    { after: '30 minutes', recipient: 'IT Operations' },
    { after: '60 minutes', recipient: 'Building Manager' },
  ];
  template = { ...DEFAULT_TEMPLATE };
  // Where a clicked template variable is inserted
  templateTarget: 'subject' | 'message' = 'message';
  testNotice = { parameter: 'Temperature', level: 'Warning', recipient: 'Facility Management Team' };
  testSending = false;

  // ---------- Step 7: Files ----------
  images: AttachedFile[] = DEMO_IMAGES.map(i => ({ ...i, tags: [...(i.tags ?? [])] }));
  documents: AttachedFile[] = DEMO_DOCS.map(d => ({ ...d }));
  primaryImage: number | null = this.images[0]?.id ?? null;
  selectedImageId: number | null = this.images[0]?.id ?? null;
  imageMenu: number | null = null;
  imageTagInput = '';
  imageTagOpen = false;
  lightbox: AttachedFile | null = null;
  editingDoc: number | null = null;
  docDraft = { docType: '', description: '', version: '' };
  dragTarget: 'image' | 'doc' | null = null;
  fileError = '';
  private fileSeq = 100;

  // ---------- Step 8: Review ----------
  confirmed = false;
  submitting = false;
  showReviewSecret = false;

  toast = '';
  private timers: ReturnType<typeof setTimeout>[] = [];
  private toastTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    this.syncThresholds();
    // Demo rule that has no matching sensor parameter, shown switched off
    this.addRule('aqi', false);
  }

  ngOnDestroy(): void {
    this.timers.forEach(clearTimeout);
    clearTimeout(this.toastTimer);
    [...this.images, ...this.documents].forEach(f => this.revoke(f));
  }

  // ---------- Stepper ----------
  get current() {
    return this.steps[this.step - 1];
  }

  get nextStep() {
    return this.steps[this.step];
  }

  goToStep(step: StepId): void {
    if (step === this.step || step > this.reached) return;
    this.direction = step > this.step ? 'forward' : 'back';
    this.step = step;
    if (step === 6) this.syncThresholds();
  }

  next(): void {
    // Commit an open custom-field edit rather than blocking on it
    if (this.step === 5 && !this.saveField()) return;
    this.submitted = true;
    if (!this.canContinue) {
      this.showToast('Fill in the required fields to continue');
      return;
    }
    this.submitted = false;
    if (this.step === LAST_STEP) return this.addDevice();
    const target = (this.step + 1) as StepId;
    if (target > this.reached) this.reached = target;
    this.goToStep(target);
  }

  back(): void {
    if (this.step === 1) this.close();
    else this.goToStep((this.step - 1) as StepId);
  }

  close(): void {
    this.router.navigate(['/devices']);
  }

  isDone(id: StepId): boolean {
    return id < this.reached && id !== this.step && this.stepValid(id);
  }

  stepValid(id: StepId): boolean {
    switch (id) {
      case 1: {
        const b = this.basic;
        return !!(b.name.trim() && b.type && b.serial.trim() && b.category && b.status);
      }
      case 2: {
        const l = this.location;
        const placed = l.mode === 'map' ? !!this.marker : l.lat !== null && l.lng !== null;
        return !!(l.site && l.space && l.team && placed);
      }
      case 3: {
        const c = this.connection;
        const staticOk = c.ipMode === 'dhcp' || !!(c.ip && c.subnet && c.gateway);
        return !!(c.type && c.protocol && c.broker.trim() && c.port) && staticOk;
      }
      case 4:
        return this.enabledParameters.length > 0 && !!this.reading.sampling && !!this.reading.reporting;
      case 6:
        return (
          !this.thresholds.some(t => t.enabled && this.thresholdIssue(t)) &&
          this.activeChannels.length > 0 &&
          this.recipients.length > 0 &&
          (!this.escalationOn || this.escalationLevels.every(l => !!l.recipient)) &&
          !!this.template.subject.trim() &&
          !!this.template.message.trim()
        );
      case 5:
        return this.editingField === null && !!(this.meta.assetCategory && this.meta.function && this.meta.department);
      case 8:
        return this.confirmed && this.steps.slice(0, 7).every(s => this.stepValid(s.id));
      default:
        return true;
    }
  }

  get canContinue(): boolean {
    return this.stepValid(this.step);
  }

  // Shows the required-field error state only after a failed "Next"
  invalid(value: unknown): boolean {
    return this.submitted && (value === null || value === undefined || String(value).trim() === '');
  }

  // ---------- Step 1 ----------
  get useCases() {
    return USE_CASES[this.basic.type] ?? [];
  }

  get statusTone(): string {
    return this.basic.status;
  }

  // ---------- Step 2 ----------
  get selectedRoom(): FloorRoom | undefined {
    return this.rooms.find(r => r.id === this.location.space);
  }

  get floorLabel(): string {
    return this.floors.find(f => f.value === this.location.floor)?.label ?? '';
  }

  get locationPath(): string {
    return [this.location.site, this.location.building, this.floorLabel, this.selectedRoom?.label].filter(Boolean).join(' > ');
  }

  get planFile(): string {
    return this.planUpload || `${this.location.building.replace(/\s+/g, '_')}_${this.location.floor}.png`;
  }

  get filteredAssets(): string[] {
    const q = this.assetQuery.trim().toLowerCase();
    return ASSETS.filter(a => a.toLowerCase().includes(q));
  }

  pickAsset(asset: string): void {
    this.location.asset = asset;
    this.assetQuery = asset;
    this.assetOpen = false;
  }

  onAssetBlur(): void {
    // Let a click on an option land before the list closes
    this.later(() => (this.assetOpen = false), 150);
  }

  selectLevel(level: string): void {
    this.location.floor = level;
  }

  onSpaceChange(id: string): void {
    const room = this.rooms.find(r => r.id === id);
    if (room) this.placeMarker({ x: room.x + room.w / 2, y: room.y + room.h / 2 });
  }

  onPlanClick(event: MouseEvent): void {
    if (this.location.mode !== 'map') return;
    const svg = event.currentTarget as SVGSVGElement;
    const rect = svg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * PLAN_W;
    const y = ((event.clientY - rect.top) / rect.height) * PLAN_H;
    const room = this.rooms.find(r => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
    if (room) this.location.space = room.id;
    this.placeMarker({ x, y });
  }

  private placeMarker(pos: MarkerPos): void {
    this.marker = pos;
    this.location.lat = +(GEO_ORIGIN.lat - pos.y * GEO_SCALE).toFixed(4);
    this.location.lng = +(GEO_ORIGIN.lng + pos.x * GEO_SCALE).toFixed(4);
  }

  zoom(delta: number): void {
    this.planZoom = Math.min(2, Math.max(0.6, +(this.planZoom + delta).toFixed(2)));
  }

  resetZoom(): void {
    this.planZoom = 1;
  }

  onPlanUpload(input: HTMLInputElement): void {
    const file = input.files?.[0];
    if (file) {
      this.planUpload = file.name;
      this.showToast(`${file.name} uploaded`);
    }
    input.value = '';
  }

  // ---------- Step 3 ----------
  get connectionLabel(): string {
    const type = this.connectionTypes.find(t => t.value === this.connection.type)?.label ?? this.connection.type;
    return this.connection.type === 'Ethernet' || this.connection.type === 'Wi-Fi'
      ? `${type} (${this.connection.ipMode === 'dhcp' ? 'DHCP' : 'Static'})`
      : type;
  }

  get usesIp(): boolean {
    return ['Ethernet', 'Wi-Fi', 'Cellular'].includes(this.connection.type);
  }

  isOn(key: string): boolean {
    return !!this.advanced.find(a => a.key === key)?.on;
  }

  selectConnection(value: string): void {
    this.connection.type = value;
    this.testState = 'idle';
  }

  testConnection(): void {
    if (this.testState === 'testing') return;
    this.testState = 'testing';
    this.later(() => {
      const ok = !!this.connection.broker.trim() && this.connection.port > 0 && this.connection.port < 65536;
      this.testState = ok ? 'ok' : 'fail';
      this.testedAt = new Date();
    }, TEST_DELAY_MS);
  }

  // ---------- Step 4 ----------
  get enabledParameters(): SensorParameter[] {
    return this.parameters.filter(p => p.enabled);
  }

  get canAddParameter(): boolean {
    return EXTRA_PARAMETERS.some(e => !this.parameters.some(p => p.key === e.key));
  }

  addParameter(): void {
    const extra = EXTRA_PARAMETERS.find(e => !this.parameters.some(p => p.key === e.key));
    if (!extra) return;
    this.parameters.push({ ...extra });
    this.showToast(`${extra.label} parameter added`);
  }

  refreshReadings(): void {
    if (this.refreshing) return;
    this.refreshing = true;
    this.later(() => {
      this.parameters.forEach(p => {
        const jitter = (Math.random() - 0.5) * (p.value > 100 ? 10 : 1);
        p.value = +(p.value + jitter).toFixed(1);
      });
      this.series = this.series.map(v => +(v + (Math.random() - 0.5) * 0.6).toFixed(1));
      this.readingsAt = new Date();
      this.refreshing = false;
    }, REFRESH_MS);
  }

  private chartX(i: number): number {
    return CHART.padL + (i / (this.series.length - 1)) * (CHART.w - CHART.padL - CHART.padR);
  }

  private chartY(v: number): number {
    const span = CHART.h - CHART.padT - CHART.padB;
    return CHART.padT + (1 - (v - CHART.min) / (CHART.max - CHART.min)) * span;
  }

  get chart() {
    const pts = this.series.map((v, i) => [this.chartX(i), this.chartY(v)]);
    const line = pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
    const base = CHART.h - CHART.padB;
    const area = `${line} L${pts[pts.length - 1][0].toFixed(1)},${base} L${pts[0][0].toFixed(1)},${base} Z`;
    const yTicks = [10, 15, 20, 25, 30].map(v => ({ v, y: this.chartY(v) }));
    const xTicks = [0, 4, 8, 12, 16, 20].map(h => ({ label: `${String(h).padStart(2, '0')}:00`, x: this.chartX(h) }));
    const hover = this.hoverIndex === null ? null : { x: pts[this.hoverIndex][0], y: pts[this.hoverIndex][1], v: this.series[this.hoverIndex], h: this.hoverIndex };
    return { w: CHART.w, h: CHART.h, line, area, yTicks, xTicks, hover, left: CHART.padL, right: CHART.w - CHART.padR, base };
  }

  onChartMove(event: MouseEvent): void {
    const svg = event.currentTarget as SVGSVGElement;
    const rect = svg.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * CHART.w;
    const ratio = (x - CHART.padL) / (CHART.w - CHART.padL - CHART.padR);
    this.hoverIndex = Math.min(this.series.length - 1, Math.max(0, Math.round(ratio * (this.series.length - 1))));
  }

  // ---------- Step 5 ----------
  get tagMatches(): TagOption[] {
    const q = this.tagInput.trim().toLowerCase();
    return this.suggestedTags.filter(t => !this.hasTag(t.label) && t.label.toLowerCase().includes(q));
  }

  // Offer "Create" only when the typed text isn't already a tag or suggestion
  get canCreateTag(): boolean {
    const q = this.tagInput.trim().toLowerCase();
    return !!q && !this.tags.some(t => t.label.toLowerCase() === q) && !this.suggestedTags.some(t => t.label.toLowerCase() === q);
  }

  hasTag(label: string): boolean {
    return this.tags.some(t => t.label === label);
  }

  addTag(raw = this.tagInput): void {
    const label = raw.trim().replace(/\s+/g, ' ');
    this.tagInput = '';
    if (!label || this.tags.some(t => t.label.toLowerCase() === label.toLowerCase())) return;
    const known = this.suggestedTags.find(t => t.label.toLowerCase() === label.toLowerCase());
    this.tags.push(known ?? { label, tone: CUSTOM_TAG_TONES[this.tags.length % CUSTOM_TAG_TONES.length] });
  }

  addNewTag(input: HTMLInputElement): void {
    if (this.tagInput.trim()) this.addTag();
    else input.focus();
  }

  toggleTag(tag: TagOption): void {
    if (this.hasTag(tag.label)) this.removeTag(tag.label);
    else this.tags.push(tag);
  }

  onTagKey(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ',') {
      event.preventDefault();
      this.addTag();
    } else if (event.key === 'Escape') {
      this.tagMenuOpen = false;
    } else if (event.key === 'Backspace' && !this.tagInput && this.tags.length) {
      this.tags.pop();
    }
  }

  onTagBlur(): void {
    // Let a click on an option land before the list closes
    this.later(() => (this.tagMenuOpen = false), 150);
  }

  removeTag(label: string): void {
    this.tags = this.tags.filter(t => t.label !== label);
  }

  get filledFields(): CustomField[] {
    return this.customFields.filter(f => f.field.trim());
  }

  editField(index: number): void {
    if (this.editingField !== null && !this.saveField()) return;
    this.editingField = index;
    this.fieldDraft = { ...this.customFields[index] };
  }

  addField(): void {
    if (this.editingField !== null && !this.saveField()) return;
    this.customFields.push({ field: '', value: '', description: '' });
    this.editField(this.customFields.length - 1);
  }

  saveField(): boolean {
    if (this.editingField === null) return true;
    const draft = { field: this.fieldDraft.field.trim(), value: this.fieldDraft.value.trim(), description: this.fieldDraft.description.trim() };
    if (!draft.field) {
      this.showToast('Field name is required');
      return false;
    }
    const duplicate = this.customFields.some((f, i) => i !== this.editingField && f.field.toLowerCase() === draft.field.toLowerCase());
    if (duplicate) {
      this.showToast(`${draft.field} already exists`);
      return false;
    }
    this.customFields[this.editingField] = draft;
    this.editingField = null;
    return true;
  }

  cancelField(): void {
    if (this.editingField === null) return;
    // A row added but never saved is dropped on cancel
    if (!this.customFields[this.editingField].field) this.customFields.splice(this.editingField, 1);
    this.editingField = null;
  }

  onFieldKey(event: KeyboardEvent): void {
    if (event.key === 'Enter') this.saveField();
    else if (event.key === 'Escape') this.cancelField();
  }

  removeField(index: number): void {
    if (this.editingField === index) this.editingField = null;
    else if (this.editingField !== null && this.editingField > index) this.editingField--;
    this.customFields.splice(index, 1);
  }

  // ---------- Step 6 ----------
  // Keeps one rule per enabled parameter, preserving edits and manually added rules
  private syncThresholds(): void {
    const fromParams = this.enabledParameters.map(p => {
      const existing = this.thresholds.find(t => t.key === p.key);
      return existing ? { ...existing, manual: false } : this.newRule({ key: p.key, parameter: p.label, unit: p.unit, icon: p.icon, tone: p.tone });
    });
    const manual = this.thresholds.filter(t => t.manual && !fromParams.some(f => f.key === t.key));
    this.thresholds = [...fromParams, ...manual];
  }

  private newRule(base: Pick<AlarmThreshold, 'key' | 'parameter' | 'unit' | 'icon' | 'tone'>, enabled = true): AlarmThreshold {
    const preset = THRESHOLD_PRESETS[base.parameter] ?? { condition: 'Above' as const, warnHigh: null, warnLow: null, critHigh: null, critLow: null, hysteresis: null, duration: '5 min' };
    return { ...base, ...preset, enabled };
  }

  // Parameters that can still get a rule: disabled sensor parameters first, then extras
  private get ruleCandidates(): Pick<AlarmThreshold, 'key' | 'parameter' | 'unit' | 'icon' | 'tone'>[] {
    const params = this.parameters.map(p => ({ key: p.key, parameter: p.label, unit: p.unit, icon: p.icon, tone: p.tone }));
    const all = [...params, ...RULE_EXTRAS.filter(e => !params.some(p => p.key === e.key))];
    return all.filter(c => !this.thresholds.some(t => t.key === c.key));
  }

  get canAddRule(): boolean {
    return this.ruleCandidates.length > 0;
  }

  addRule(key?: string, enabled = true): void {
    const candidate = key ? this.ruleCandidates.find(c => c.key === key) : this.ruleCandidates[0];
    if (!candidate) return;
    this.thresholds.push({ ...this.newRule(candidate, enabled), manual: true });
    if (key === undefined) {
      this.activeRule = candidate.key;
      this.showToast(`${candidate.parameter} rule added`);
    }
  }

  removeRule(rule: AlarmThreshold): void {
    this.thresholds = this.thresholds.filter(t => t !== rule);
  }

  hasLow(t: AlarmThreshold): boolean {
    return t.condition !== 'Above';
  }

  hasHigh(t: AlarmThreshold): boolean {
    return t.condition !== 'Below';
  }

  thresholdIssue(t: AlarmThreshold): string {
    const set = (v: number | null): v is number => v !== null && v !== undefined && String(v) !== '';
    if (this.hasHigh(t) && (!set(t.warnHigh) || !set(t.critHigh))) return 'Enter warning and critical high limits';
    if (this.hasLow(t) && (!set(t.warnLow) || !set(t.critLow))) return 'Enter warning and critical low limits';
    if (this.hasHigh(t) && t.critHigh! <= t.warnHigh!) return 'Critical high must be above warning high';
    if (this.hasLow(t) && t.critLow! >= t.warnLow!) return 'Critical low must be below warning low';
    if (this.hasHigh(t) && this.hasLow(t) && t.warnLow! >= t.warnHigh!) return 'Warning low must be below warning high';
    if (set(t.hysteresis) && t.hysteresis < 0) return 'Hysteresis cannot be negative';
    return '';
  }

  ruleSummary(t: AlarmThreshold, level: 'warn' | 'crit'): string {
    const high = level === 'warn' ? t.warnHigh : t.critHigh;
    const low = level === 'warn' ? t.warnLow : t.critLow;
    const parts: string[] = [];
    if (this.hasHigh(t) && high !== null) parts.push(`> ${high}`);
    if (this.hasLow(t) && low !== null) parts.push(`< ${low}`);
    return parts.join(' or ') || '-';
  }

  focusRule(key: string): void {
    this.activeRule = this.activeRule === key ? '' : key;
  }

  get activeChannels(): string[] {
    return this.channels.filter(c => c.on).map(c => c.label);
  }

  isChannelOn(key: string): boolean {
    return !!this.channels.find(c => c.key === key)?.on;
  }

  get recipientMatches(): Recipient[] {
    const q = this.recipientQuery.trim().toLowerCase();
    return DIRECTORY.filter(r => !this.recipients.some(x => x.id === r.id) && (r.name.toLowerCase().includes(q) || r.type.toLowerCase().includes(q)));
  }

  get recipientOptions() {
    return this.recipients.map(r => ({ label: r.name, value: r.name }));
  }

  get ruleOptions() {
    return this.thresholds.filter(t => t.enabled).map(t => ({ label: t.parameter, value: t.parameter }));
  }

  get selectedRecipients(): number {
    return this.recipients.filter(r => r.selected).length;
  }

  addRecipient(match?: Recipient): void {
    const pick = match ?? this.recipientMatches[0];
    if (!pick) {
      this.showToast(this.recipientQuery.trim() ? 'No matching user, role or group' : 'Search for a user, role or group');
      return;
    }
    this.recipients.push({ ...pick });
    this.recipientQuery = '';
    this.recipientMenuOpen = false;
  }

  onRecipientBlur(): void {
    // Let a click on an option land before the list closes
    this.later(() => (this.recipientMenuOpen = false), 150);
  }

  removeRecipient(recipient: Recipient): void {
    this.recipients = this.recipients.filter(r => r !== recipient);
    this.clearRecipientRefs();
  }

  removeSelectedRecipients(): void {
    this.recipients = this.recipients.filter(r => !r.selected);
    this.clearRecipientRefs();
  }

  // Escalation levels and the test notification can't point at a removed recipient
  private clearRecipientRefs(): void {
    const names = this.recipients.map(r => r.name);
    this.escalationLevels.forEach(l => !names.includes(l.recipient) && (l.recipient = ''));
    if (!names.includes(this.testNotice.recipient)) this.testNotice.recipient = names[0] ?? '';
  }

  toggleRecipientChannel(recipient: Recipient, key: 'email' | 'sms' | 'app'): void {
    recipient[key] = !recipient[key];
  }

  insertVariable(variable: string, subject: HTMLInputElement, message: HTMLTextAreaElement): void {
    const el = this.templateTarget === 'subject' ? subject : message;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? start;
    const value = el.value.slice(0, start) + variable + el.value.slice(end);
    this.template[this.templateTarget] = value;
    // Restore the caret after Angular writes the new value
    this.later(() => {
      el.focus();
      el.setSelectionRange(start + variable.length, start + variable.length);
    }, 0);
  }

  sendTest(): void {
    if (this.testSending) return;
    const t = this.testNotice;
    if (!t.parameter || !t.level || !t.recipient) {
      this.showToast('Choose a parameter, alarm level and recipient');
      return;
    }
    if (!this.activeChannels.length) {
      this.showToast('Turn on at least one notification channel');
      return;
    }
    this.testSending = true;
    this.later(() => {
      this.testSending = false;
      this.showToast(`${t.level} test for ${t.parameter} sent to ${t.recipient} via ${this.activeChannels.join(', ')}`);
    }, TEST_DELAY_MS);
  }

  // ---------- Step 7 ----------
  onDragOver(event: DragEvent, target: 'image' | 'doc'): void {
    event.preventDefault();
    this.dragTarget = target;
  }

  onDrop(event: DragEvent, kind: 'image' | 'doc'): void {
    event.preventDefault();
    this.dragTarget = null;
    this.acceptFiles(Array.from(event.dataTransfer?.files ?? []), kind);
  }

  onFilesPicked(input: HTMLInputElement, kind: 'image' | 'doc'): void {
    this.acceptFiles(Array.from(input.files ?? []), kind);
    input.value = '';
  }

  private acceptFiles(files: File[], kind: 'image' | 'doc'): void {
    const allowed = kind === 'image' ? ACCEPTED_IMAGES : ACCEPTED_DOCS;
    const today = new Date().toISOString().slice(0, 10);
    this.fileError = '';
    let added = 0;
    for (const file of files) {
      const ext = file.name.slice(file.name.lastIndexOf('.')).toLowerCase();
      if (!allowed.includes(ext)) {
        this.fileError = `${file.name}: unsupported file type.`;
        continue;
      }
      if (file.size > MAX_FILE_BYTES) {
        this.fileError = `${file.name}: larger than 10 MB.`;
        continue;
      }
      const entry: AttachedFile = {
        id: this.fileSeq++,
        name: file.name,
        sizeKb: Math.max(1, Math.round(file.size / 1024)),
        kind,
        url: URL.createObjectURL(file),
        description: '',
        uploadedOn: today,
        uploadedBy: CURRENT_USER,
      };
      if (kind === 'image') {
        entry.capturedOn = file.lastModified ? new Date(file.lastModified).toISOString().slice(0, 10) : today;
        entry.tags = [];
        this.images.push(entry);
        if (this.primaryImage === null) this.primaryImage = entry.id;
        this.selectedImageId = entry.id;
      } else {
        entry.docType = DOC_TYPE_HINTS.find(([re]) => re.test(file.name))?.[1] ?? 'Other';
        entry.version = 'v1.0';
        this.documents.push(entry);
      }
      added++;
    }
    if (added) this.showToast(`${added} ${kind === 'image' ? 'image' : 'document'}${added > 1 ? 's' : ''} uploaded`);
  }

  private revoke(file: AttachedFile): void {
    if (file.url?.startsWith('blob:')) URL.revokeObjectURL(file.url);
  }

  removeFile(file: AttachedFile): void {
    this.revoke(file);
    if (file.kind === 'image') {
      this.images = this.images.filter(i => i.id !== file.id);
      if (this.primaryImage === file.id) this.primaryImage = this.images[0]?.id ?? null;
      if (this.selectedImageId === file.id) this.selectedImageId = this.images[0]?.id ?? null;
      this.imageMenu = null;
    } else {
      if (this.editingDoc === file.id) this.editingDoc = null;
      this.documents = this.documents.filter(d => d.id !== file.id);
    }
  }

  get selectedImage(): AttachedFile | undefined {
    return this.images.find(i => i.id === this.selectedImageId);
  }

  selectImage(img: AttachedFile): void {
    this.selectedImageId = img.id;
    this.imageMenu = null;
    this.imageTagOpen = false;
  }

  toggleImageMenu(img: AttachedFile, event: Event): void {
    event.stopPropagation();
    this.imageMenu = this.imageMenu === img.id ? null : img.id;
  }

  setPrimary(img: AttachedFile): void {
    this.primaryImage = img.id;
    this.imageMenu = null;
    this.showToast(`${img.name} set as primary image`);
  }

  // Keeps the original extension when the name is edited without one
  onImageRename(img: AttachedFile, value: string): void {
    const ext = img.name.slice(img.name.lastIndexOf('.'));
    const name = value.trim();
    if (!name) return;
    img.name = name.includes('.') ? name : name + ext;
  }

  openImageTag(input: HTMLInputElement): void {
    this.imageTagOpen = true;
    this.later(() => input.focus(), 0);
  }

  addImageTag(img: AttachedFile): void {
    const tag = this.imageTagInput.trim();
    if (tag && !img.tags?.some(t => t.toLowerCase() === tag.toLowerCase())) img.tags = [...(img.tags ?? []), tag];
    this.imageTagInput = '';
    this.imageTagOpen = false;
  }

  removeImageTag(img: AttachedFile, tag: string): void {
    img.tags = img.tags?.filter(t => t !== tag);
  }

  openLightbox(img: AttachedFile): void {
    this.lightbox = img;
    this.imageMenu = null;
  }

  viewDoc(doc: AttachedFile): void {
    if (doc.url) window.open(doc.url, '_blank', 'noopener');
    else this.showToast(`Preview is not available for the sample file ${doc.name}`);
  }

  downloadFile(file: AttachedFile): void {
    if (!file.url) {
      this.showToast(`${file.name} is a sample file and cannot be downloaded`);
      return;
    }
    const link = document.createElement('a');
    link.href = file.url;
    link.download = file.name;
    link.click();
  }

  editDoc(doc: AttachedFile): void {
    this.editingDoc = doc.id;
    this.docDraft = { docType: doc.docType ?? 'Other', description: doc.description, version: doc.version ?? '' };
  }

  saveDoc(doc: AttachedFile): void {
    doc.docType = this.docDraft.docType;
    doc.description = this.docDraft.description.trim();
    doc.version = this.docDraft.version.trim() || 'v1.0';
    this.editingDoc = null;
  }

  onDocKey(event: KeyboardEvent, doc: AttachedFile): void {
    if (event.key === 'Enter') this.saveDoc(doc);
    else if (event.key === 'Escape') this.editingDoc = null;
  }

  isSheet(name: string): boolean {
    return /\.(xlsx?|csv)$/i.test(name);
  }

  fileSize(kb: number): string {
    return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${kb} KB`;
  }

  fileExt(name: string): string {
    return name.slice(name.lastIndexOf('.') + 1).toUpperCase();
  }

  // ---------- Step 8 ----------
  get statusLabel(): string {
    return this.statusOptions.find(s => s.value === this.basic.status)?.label ?? '';
  }

  get parameterNames(): string {
    return this.enabledParameters.map(p => p.label).join(', ');
  }

  get parameterUnits(): string {
    return [...new Set(this.enabledParameters.map(p => p.unit))].join(', ');
  }

  get enabledRules(): AlarmThreshold[] {
    return this.thresholds.filter(t => t.enabled);
  }

  ruleReview(t: AlarmThreshold): string {
    const unit = t.unit === '%RH' ? '%' : ` ${t.unit}`;
    const fmt = (summary: string) => summary.replace(/(-?\d+(\.\d+)?)/g, `$1${unit}`);
    return `${fmt(this.ruleSummary(t, 'warn'))} (Warning), ${fmt(this.ruleSummary(t, 'crit'))} (Critical)`;
  }

  get recipientNames(): string {
    return this.recipients.map(r => r.name).join(', ');
  }

  get escalationSummary(): string {
    if (!this.escalationOn) return 'Disabled';
    return this.escalationLevels.map((l, i) => `Level ${i + 1}: ${l.after.replace('minutes', 'min')}`).join(', ');
  }

  addDevice(): void {
    if (this.submitting) return;
    this.submitting = true;
    // Simulated save; swap for the real API call when available
    this.later(() => {
      this.submitting = false;
      this.showToast(`${this.basic.name} added successfully`);
      this.later(() => this.close(), 900);
    }, SUBMIT_DELAY_MS);
  }

  // ---------- Helpers ----------
  trackByIndex(index: number): number {
    return index;
  }

  private later(fn: () => void, ms: number): void {
    this.timers.push(setTimeout(fn, ms));
  }

  showToast(message: string): void {
    this.toast = message;
    clearTimeout(this.toastTimer);
    this.toastTimer = setTimeout(() => (this.toast = ''), TOAST_MS);
  }
}
