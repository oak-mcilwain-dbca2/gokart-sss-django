const fill = '#ff6600';
const stroke = '#7c3100';

export const TRACKING_FIELDS = [
  'id',
  'registration',
  'rin_display',
  'deviceid',
  'symbol',
  'district_display',
  'usual_driver',
  'callsign_display',
  'usual_location',
  'current_driver',
  'contractor_details',
  'source_device_type',
];

export const TRACKING_TINTS = {
  red: [
    [fill, '#ed2727'],
    [stroke, '#480000'],
  ],
  orange: [
    [fill, '#ff6600'],
    [stroke, '#562200'],
  ],
  yellow: [
    [fill, '#ffd700'],
    [stroke, '#413104'],
  ],
  green: [
    [fill, '#71c837'],
    [stroke, '#1b310d'],
  ],
  selected: [
    ['#000000', '#2199e8'],
    [stroke, '#2199e8'],
    [fill, '#ffffff'],
  ],
};

export const RIN_SYMBOLS = [
  'heavy duty',
  'gang truck',
  'dozer',
  'loader',
  'grader',
  'tender',
  'float',
];
