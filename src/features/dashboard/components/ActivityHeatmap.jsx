import { useState } from 'react'
import { generateHeatmapData } from '../data/battlesData'
import { DashboardCard } from './DashboardCard'

export function ActivityHeatmap() {
  const heatmapData = generateHeatmapData()
  const [hoveredCell, setHoveredCell] = useState(null)
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 })

  // Tailored class configurations for battle activity counts (0 to 4)
  const cellColorClasses = [
    'bg-void-900/60 border border-void-800 hover:border-void-600', // 0: inactive
    'bg-neon-cyan/15 border border-neon-cyan/20 hover:border-neon-cyan/40 shadow-[inset_0_0_3px_rgba(0,240,255,0.05)]', // 1: low
    'bg-neon-cyan/35 border border-neon-cyan/40 hover:border-neon-cyan/60 shadow-[0_0_6px_rgba(0,240,255,0.1)]', // 2: medium
    'bg-neon-cyan/65 border border-neon-cyan/60 hover:border-neon-cyan/80 shadow-[0_0_10px_rgba(0,240,255,0.25)]', // 3: high
    'bg-neon-cyan border border-neon-cyan/90 hover:bg-white shadow-[0_0_16px_rgba(0,240,255,0.55)]', // 4: extreme
  ]

  const handleMouseMove = (e, cell) => {
    // Relative tracking inside the dashboard card
    const rect = e.currentTarget.getBoundingClientRect()
    const parentRect = e.currentTarget.parentElement.getBoundingClientRect()
    
    // Set tooltip coordinate offsets slightly above the cell
    setTooltipPos({
      x: rect.left - parentRect.left + (rect.width / 2),
      y: rect.top - parentRect.top - 46,
    })
    setHoveredCell(cell)
  }

  // Row header identifiers (Days of the week)
  const rowLabels = ['Sun', '', 'Tue', '', 'Thu', '', 'Sat']

  return (
    <DashboardCard title="Arena Log" subtitle="Battle heatmap" className="relative flex flex-col justify-between">
      <div className="relative mt-2 overflow-x-auto pb-2">
        {/* Hover Tooltip display */}
        {hoveredCell && (
          <div
            className="absolute z-30 pointer-events-none glass-panel border-neon-cyan/40 bg-void-950/95 px-2.5 py-1.5 text-center font-mono text-[9px] -translate-x-1/2 transition-all duration-100 ease-out"
            style={{
              left: `${tooltipPos.x}px`,
              top: `${tooltipPos.y}px`,
            }}
          >
            <p className="font-bold text-void-150 leading-none">{hoveredCell.date}</p>
            <p className="mt-1 text-neon-cyan font-semibold leading-none">
              {hoveredCell.battles === 0 ? 'No battles fought' : `${hoveredCell.battles} battles completed`}
            </p>
          </div>
        )}

        <div className="flex min-w-[340px] gap-2.5 pl-1.5">
          {/* Day Label rows */}
          <div className="grid grid-rows-7 gap-1 font-mono text-[9px] text-void-500 justify-items-end pr-1 pt-1 leading-none select-none">
            {rowLabels.map((lbl, idx) => (
              <div key={idx} className="h-[13px] flex items-center">
                {lbl}
              </div>
            ))}
          </div>

          {/* Matrix cell grids: 12 columns, 7 rows */}
          <div className="relative grid grid-flow-col grid-rows-7 gap-[5px] flex-1">
            {heatmapData.map((cell, idx) => (
              <div
                key={idx}
                className={`size-[13px] rounded-[3px] transition-all duration-150 cursor-pointer ${
                  cellColorClasses[cell.count]
                }`}
                onMouseEnter={(e) => handleMouseMove(e, cell)}
                onMouseLeave={() => setHoveredCell(null)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Heatmap Legend */}
      <div className="mt-4 flex items-center justify-between border-t border-border-subtle/55 pt-3 font-mono text-[8px] text-void-400">
        <span>12 Weeks Historical activity</span>
        <div className="flex items-center gap-1">
          <span>Less</span>
          <div className="size-[9px] rounded-sm bg-void-900/60 border border-void-800" />
          <div className="size-[9px] rounded-sm bg-neon-cyan/15 border border-neon-cyan/20" />
          <div className="size-[9px] rounded-sm bg-neon-cyan/35 border border-neon-cyan/40" />
          <div className="size-[9px] rounded-sm bg-neon-cyan/65 border border-neon-cyan/60" />
          <div className="size-[9px] rounded-sm bg-neon-cyan border border-neon-cyan/90 shadow-[0_0_4px_rgba(0,240,255,0.3)]" />
          <span>More</span>
        </div>
      </div>
    </DashboardCard>
  )
}
