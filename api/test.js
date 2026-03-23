export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }
  res.json({
	meta: {
		generated_at: "2026-03-16T08:00:00Z",
		period: "Q1-2026",
		facility: "Greenfield Industrial Complex",
		sources: [
			"scada",
			"waterworks",
			"waste_mgmt",
			"hr_system",
			"security_ops",
		],
	},

	scada: {
		site: "Greenfield Plant A",
		readings: [
			{
				parameter: "electricity_kwh",
				value: 48320,
				unit: "kWh",
				timestamp: "2026-03-01T00:00:00Z",
				meter_id: "EM-001",
			},
			{
				parameter: "natural_gas_m3",
				value: 1240,
				unit: "m3",
				timestamp: "2026-03-01T00:00:00Z",
				meter_id: "GM-002",
			},
			{
				parameter: "solar_kwh",
				value: 6800,
				unit: "kWh",
				timestamp: "2026-03-01T00:00:00Z",
				meter_id: "SOL-003",
			},
			{
				parameter: "diesel_litres",
				value: 340,
				unit: "L",
				timestamp: "2026-03-01T00:00:00Z",
				meter_id: "DG-004",
			},
		],
		emissions_kg_co2e: {
			scope1: 892.4,
			scope2: 19328.0,
			total: 20220.4,
		},
	},

	waterworks: {
		site_id: "GF-A",
		report_month: "2026-03",
		consumption: [
			{
				source: "municipal_supply",
				volume_m3: 2140,
				cost_usd: 1284,
			},
			{
				source: "recycled_water",
				volume_m3: 430,
				cost_usd: 0,
			},
			{
				source: "rainwater_harvested",
				volume_m3: 120,
				cost_usd: 0,
			},
		],
		discharge: {
			to_sewer_m3: 1800,
			treated_on_site_m3: 890,
			recycled_m3: 430,
		},
		water_stress_index: 0.62,
	},

	waste_mgmt: {
		collection_period: "March 2026",
		facility: "Greenfield Plant A",
		streams: [
			{
				category: "General Waste",
				tonnes: 12.4,
				disposal_method: "Landfill",
				contractor: "CityWaste Ltd",
			},
			{
				category: "Recyclables",
				tonnes: 8.7,
				disposal_method: "Recycling",
				contractor: "GreenLoop",
			},
			{
				category: "Hazardous",
				tonnes: 0.9,
				disposal_method: "Licensed Disposal",
				contractor: "SafeDispose Co",
			},
			{
				category: "Organic",
				tonnes: 3.2,
				disposal_method: "Composting",
				contractor: "EarthCycle",
			},
		],
		total_tonnes: 25.2,
		diversion_rate_pct: 50.8,
	},

	hr_system: {
		as_of: "2026-03-16",
		headcount: {
			total: 214,
			full_time: 188,
			part_time: 26,
			contractors: 31,
		},
		demographics: {
			gender: {
				male: 124,
				female: 88,
				non_binary: 2,
			},
			age_bands: {
				under_30: 44,
				"30_to_50": 121,
				over_50: 49,
			},
		},
		turnover: {
			voluntary_exits_ytd: 9,
			involuntary_exits_ytd: 3,
			new_hires_ytd: 18,
			turnover_rate_pct: 5.6,
		},
		training: {
			avg_hours_per_employee: 6.2,
			esg_awareness_completion_pct: 78,
			safety_training_completion_pct: 95,
		},
		incidents: {
			lost_time_injuries: 1,
			near_misses: 4,
			trir: 0.93,
		},
	},

	security_ops: {
		period: "Q1-2026",
		facility: "Greenfield Plant A",
		incidents: [
			{
				id: "SEC-2026-001",
				type: "Unauthorized Access Attempt",
				date: "2026-01-14",
				severity: "Medium",
				resolved: true,
				response_time_minutes: 12,
			},
			{
				id: "SEC-2026-002",
				type: "Equipment Tampering",
				date: "2026-02-03",
				severity: "High",
				resolved: true,
				response_time_minutes: 7,
			},
			{
				id: "SEC-2026-003",
				type: "Perimeter Breach",
				date: "2026-03-09",
				severity: "Low",
				resolved: false,
				response_time_minutes: 25,
			},
		],
		summary: {
			total_incidents: 3,
			resolved: 2,
			avg_response_time_minutes: 14.7,
			open_incidents: 1,
		},
		access_control: {
			active_badges: 231,
			suspended_badges: 4,
			failed_access_attempts: 17,
		},
	},
});
}
