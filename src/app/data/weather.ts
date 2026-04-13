// Forecast data for Al Sharqiyah — April 7-11, 2026
// Based on typical spring weather patterns for Eastern Province, Saudi Arabia

export interface ForecastDay {
  date: string;
  label: string;
  shortLabel: string;
  data: HourlyForecast[];
}

export interface HourlyForecast {
  time: string;
  condition: string;
  conditionIcon: string;
  precipitation: number; // mm/h
  temperature: number; // °C
  humidity: number; // %
  windSpeed: number; // km/h
  windDir: string;
  threshold?: boolean;
}

export const FORECAST_DAYS: ForecastDay[] = [
  {
    date: '07/04',
    label: 'Monday 07/04',
    shortLabel: 'Mon 7/4',
    data: [
      { time: '00:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 25, humidity: 52, windSpeed: 14, windDir: 'NW' },
      { time: '03:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 23, humidity: 56, windSpeed: 12, windDir: 'NW' },
      { time: '06:00', condition: 'Partly Cloudy', conditionIcon: '🌤', precipitation: 0.0, temperature: 24, humidity: 60, windSpeed: 15, windDir: 'N' },
      { time: '09:00', condition: 'Partly Cloudy', conditionIcon: '⛅', precipitation: 0.2, temperature: 29, humidity: 58, windSpeed: 18, windDir: 'N' },
      { time: '12:00', condition: 'Mostly Cloudy', conditionIcon: '🌥', precipitation: 0.5, temperature: 33, humidity: 55, windSpeed: 22, windDir: 'NW' },
      { time: '15:00', condition: 'Light Rain', conditionIcon: '🌧', precipitation: 1.2, temperature: 31, humidity: 64, windSpeed: 25, windDir: 'NW', threshold: true },
      { time: '18:00', condition: 'Light Rain', conditionIcon: '🌧', precipitation: 0.8, temperature: 29, humidity: 68, windSpeed: 22, windDir: 'W' },
      { time: '21:00', condition: 'Partly Cloudy', conditionIcon: '🌤', precipitation: 0.1, temperature: 27, humidity: 62, windSpeed: 18, windDir: 'W' },
    ]
  },
  {
    date: '08/04',
    label: 'Tuesday 08/04',
    shortLabel: 'Tue 8/4',
    data: [
      { time: '00:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 24, humidity: 55, windSpeed: 13, windDir: 'W' },
      { time: '03:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 22, humidity: 58, windSpeed: 11, windDir: 'W' },
      { time: '06:00', condition: 'Clear', conditionIcon: '☀️', precipitation: 0.0, temperature: 25, humidity: 54, windSpeed: 14, windDir: 'NW' },
      { time: '09:00', condition: 'Sunny', conditionIcon: '☀️', precipitation: 0.0, temperature: 31, humidity: 48, windSpeed: 19, windDir: 'NW' },
      { time: '12:00', condition: 'Sunny', conditionIcon: '☀️', precipitation: 0.0, temperature: 36, humidity: 42, windSpeed: 23, windDir: 'NW' },
      { time: '15:00', condition: 'Sunny', conditionIcon: '☀️', precipitation: 0.0, temperature: 37, humidity: 38, windSpeed: 26, windDir: 'NW' },
      { time: '18:00', condition: 'Partly Cloudy', conditionIcon: '⛅', precipitation: 0.0, temperature: 33, humidity: 44, windSpeed: 21, windDir: 'W' },
      { time: '21:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 28, humidity: 50, windSpeed: 16, windDir: 'W' },
    ]
  },
  {
    date: '09/04',
    label: 'Wednesday 09/04',
    shortLabel: 'Wed 9/4',
    data: [
      { time: '00:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 25, humidity: 52, windSpeed: 12, windDir: 'W' },
      { time: '03:00', condition: 'Partly Cloudy', conditionIcon: '🌤', precipitation: 0.0, temperature: 23, humidity: 56, windSpeed: 10, windDir: 'SW' },
      { time: '06:00', condition: 'Mostly Cloudy', conditionIcon: '🌥', precipitation: 0.3, temperature: 26, humidity: 64, windSpeed: 16, windDir: 'NW' },
      { time: '09:00', condition: 'Thunderstorm', conditionIcon: '⛈', precipitation: 2.8, temperature: 28, humidity: 78, windSpeed: 35, windDir: 'N', threshold: true },
      { time: '12:00', condition: 'Heavy Rain', conditionIcon: '🌩', precipitation: 4.2, temperature: 26, humidity: 82, windSpeed: 40, windDir: 'N', threshold: true },
      { time: '15:00', condition: 'Heavy Rain', conditionIcon: '🌩', precipitation: 3.5, temperature: 25, humidity: 85, windSpeed: 38, windDir: 'NW', threshold: true },
      { time: '18:00', condition: 'Light Rain', conditionIcon: '🌧', precipitation: 1.0, temperature: 24, humidity: 75, windSpeed: 27, windDir: 'NW' },
      { time: '21:00', condition: 'Partly Cloudy', conditionIcon: '⛅', precipitation: 0.2, temperature: 23, humidity: 68, windSpeed: 20, windDir: 'W' },
    ]
  },
  {
    date: '10/04',
    label: 'Thursday 10/04',
    shortLabel: 'Thu 10/4',
    data: [
      { time: '00:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 22, humidity: 60, windSpeed: 14, windDir: 'W' },
      { time: '03:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 21, humidity: 62, windSpeed: 12, windDir: 'W' },
      { time: '06:00', condition: 'Partly Cloudy', conditionIcon: '🌤', precipitation: 0.0, temperature: 24, humidity: 58, windSpeed: 15, windDir: 'NW' },
      { time: '09:00', condition: 'Dusty', conditionIcon: '🌫', precipitation: 0.0, temperature: 30, humidity: 35, windSpeed: 42, windDir: 'NW', threshold: true },
      { time: '12:00', condition: 'Dust Storm', conditionIcon: '🌫', precipitation: 0.0, temperature: 33, humidity: 30, windSpeed: 55, windDir: 'NW', threshold: true },
      { time: '15:00', condition: 'Dust Storm', conditionIcon: '🌫', precipitation: 0.0, temperature: 34, humidity: 28, windSpeed: 50, windDir: 'NW', threshold: true },
      { time: '18:00', condition: 'Dusty', conditionIcon: '🌫', precipitation: 0.0, temperature: 31, humidity: 32, windSpeed: 38, windDir: 'NW' },
      { time: '21:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 27, humidity: 40, windSpeed: 22, windDir: 'W' },
    ]
  },
  {
    date: '11/04',
    label: 'Friday 11/04',
    shortLabel: 'Fri 11/4',
    data: [
      { time: '00:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 24, humidity: 44, windSpeed: 16, windDir: 'W' },
      { time: '03:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 22, humidity: 48, windSpeed: 13, windDir: 'W' },
      { time: '06:00', condition: 'Clear', conditionIcon: '☀️', precipitation: 0.0, temperature: 25, humidity: 50, windSpeed: 16, windDir: 'NW' },
      { time: '09:00', condition: 'Sunny', conditionIcon: '☀️', precipitation: 0.0, temperature: 31, humidity: 44, windSpeed: 20, windDir: 'NW' },
      { time: '12:00', condition: 'Sunny', conditionIcon: '☀️', precipitation: 0.0, temperature: 36, humidity: 38, windSpeed: 24, windDir: 'NW' },
      { time: '15:00', condition: 'Sunny', conditionIcon: '☀️', precipitation: 0.0, temperature: 37, humidity: 35, windSpeed: 26, windDir: 'NW' },
      { time: '18:00', condition: 'Partly Cloudy', conditionIcon: '⛅', precipitation: 0.0, temperature: 33, humidity: 42, windSpeed: 20, windDir: 'NW' },
      { time: '21:00', condition: 'Clear', conditionIcon: '🌙', precipitation: 0.0, temperature: 27, humidity: 48, windSpeed: 15, windDir: 'W' },
    ]
  },
];

// 5-day severity by municipality
export const FIVE_DAY_SEVERITY: Record<string, ('very-high' | 'high' | 'medium' | 'low' | 'none')[]> = {
  dammam:    ['medium', 'low',    'high',     'medium', 'none'],
  'al-ahsa': ['low',    'none',   'medium',   'low',    'none'],
  jubail:    ['medium', 'low',    'high',     'high',   'low'],
  qatif:     ['high',   'medium', 'very-high','high',   'low'],
  dhahran:   ['medium', 'low',    'high',     'medium', 'none'],
  khobar:    ['medium', 'low',    'high',     'medium', 'none'],
  'hafr-batin': ['none', 'none',  'low',      'medium', 'none'],
  'ras-tanura': ['high', 'medium','very-high','high',   'low'],
  khafji:    ['low',    'none',   'medium',   'high',   'none'],
  abqaiq:    ['low',    'none',   'low',      'medium', 'none'],
};

export const MODEL_FORECASTS = [
  { model: 'ARDME1', confidence: 87, agreement: 91, bias: -0.3, rmse: 1.2, mae: 0.9, skill: 0.78, summary: 'Strong rain event Wed 09/04, dust storm Thu 10/04' },
  { model: 'ARDME2', confidence: 82, agreement: 88, bias: -0.1, rmse: 1.4, mae: 1.0, skill: 0.74, summary: 'Moderate rain Wed, reduced dust storm intensity' },
  { model: 'EC25',   confidence: 91, agreement: 94, bias: 0.2,  rmse: 0.9, mae: 0.7, skill: 0.85, summary: 'Confirms heavy rain event, high severity for coastal areas' },
  { model: 'GFS',    confidence: 78, agreement: 82, bias: 0.5,  rmse: 1.8, mae: 1.3, skill: 0.69, summary: 'Slight eastward shift in rain band, less certain on dust' },
  { model: 'ICON',   confidence: 85, agreement: 89, bias: -0.2, rmse: 1.1, mae: 0.8, skill: 0.80, summary: 'Aligns with ARDME1, predicts peak rain 12:00-15:00 Wed' },
];
