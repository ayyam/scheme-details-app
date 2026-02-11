export interface SchemeData {
  success: string;
  result: Array<{
    mf_schemes: MutualFundScheme[];
  }>;
}

export interface MutualFundScheme {
  scheme_id: number;
  scheme_name: string;
  scheme_code: string;
  isin: string;
  min_lumpsum_amount: number;
  benchmark_index_name: string;
  category_name: string;
  sub_category_name: string;
  amc_name: string;
  amc_color_codes: string;
  aum_value: string;
  nav_date: string;
  nav_value: number;
  min_investment: number;
  one_year_return: number;
  weekly: number;
  monthly: number;
  three_month: number;
  six_month: number;
  three_year_return: number;
  five_year_return: number;
  amc_image_icons: string;
  lock_in_period: string;
  exit_load: string;
  rta: string;
  listing_date: string;
  plan_type: string;
  min_sip_amount: number;
  fund_rating: string;
  riskometer_value: string;
  scheme_objective: string;
  minimum_amount: number;
  expense_ratio: number;
  analytics_data: AnalyticsData;
  sip_returns: ReturnData[];
  lumpsum_return: ReturnData[];
  holding_asset_allocation: AssetAllocation[];
  fund_managers: FundManager[];
  scheme_duration: SchemeDuration[];
  nav_json: NavData[];
}

export interface AnalyticsData {
  beta: string;
  alpha: string;
  sharpe_ratio: string;
  sortino_ratio: string;
  standard_deviation: string;
  Drawdown_1Y: string;
  Drawdown_3Y: string;
}

export interface ReturnData {
  month: string;
  percentage: number | string;
}

export interface AssetAllocation {
  asset_name: string;
  asset_percentage: number;
}

export interface FundManager {
  person_name: string;
  date_from: string;
}

export interface SchemeDuration {
  duration: string;
  NAV: number;
}

export interface NavData {
  date: string;
  value: number;
}
