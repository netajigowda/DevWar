import { motion } from 'framer-motion'
import { staggerItem } from '../../../animations/motion'

/**
 * LeaderboardFilters Component
 * 
 * Filter controls for leaderboard
 */
export function LeaderboardFilters({ filters, onFilterChange, tiers = [] }) {
  return (
    <motion.div
      className="space-y-4 rounded-lg border border-slate-700 bg-slate-800/50 p-4"
      variants={staggerItem}
    >
      <h3 className="font-semibold text-white">Filters</h3>

      <div className="grid gap-4 md:grid-cols-4">
        {/* Tier Filter */}
        <div>
          <label className="mb-2 block text-sm text-slate-400">Tier</label>
          <select
            value={filters.tier || ''}
            onChange={(e) => onFilterChange({ ...filters, tier: e.target.value || null, offset: 0 })}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none"
          >
            <option value="">All Tiers</option>
            {tiers.map((tier) => (
              <option key={tier.key} value={tier.key}>
                {tier.name}
              </option>
            ))}
          </select>
        </div>

        {/* Sort By */}
        <div>
          <label className="mb-2 block text-sm text-slate-400">Sort By</label>
          <select
            value={filters.sortBy || 'elo'}
            onChange={(e) => onFilterChange({ ...filters, sortBy: e.target.value, offset: 0 })}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none"
          >
            <option value="elo">ELO Rating</option>
            <option value="wins">Most Wins</option>
            <option value="winrate">Win Rate</option>
            <option value="matches">Most Matches</option>
          </select>
        </div>

        {/* Min Matches */}
        <div>
          <label className="mb-2 block text-sm text-slate-400">Min Matches</label>
          <input
            type="number"
            min="0"
            value={filters.minMatches || 0}
            onChange={(e) => onFilterChange({ ...filters, minMatches: parseInt(e.target.value) || 0, offset: 0 })}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none"
          />
        </div>

        {/* Results Per Page */}
        <div>
          <label className="mb-2 block text-sm text-slate-400">Results</label>
          <select
            value={filters.limit || 50}
            onChange={(e) => onFilterChange({ ...filters, limit: parseInt(e.target.value), offset: 0 })}
            className="w-full rounded-lg border border-slate-600 bg-slate-700 px-3 py-2 text-white transition-colors focus:border-blue-500 focus:outline-none"
          >
            <option value="25">25 per page</option>
            <option value="50">50 per page</option>
            <option value="100">100 per page</option>
          </select>
        </div>
      </div>
    </motion.div>
  )
}
