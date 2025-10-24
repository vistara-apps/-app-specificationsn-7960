import React from 'react'
import { Activity, Cpu, TestTube, Clock } from 'lucide-react'

const StatsOverview = ({ activeDevices, totalDevices, totalSamples, pendingTests }) => {
  const stats = [
    {
      icon: Activity,
      label: 'Active Devices',
      value: `${activeDevices}/${totalDevices}`,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      icon: TestTube,
      label: 'Samples Processed',
      value: totalSamples.toLocaleString(),
      color: 'text-medical-600',
      bgColor: 'bg-medical-50'
    },
    {
      icon: Clock,
      label: 'Pending Tests',
      value: pendingTests,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    },
    {
      icon: Cpu,
      label: 'System Status',
      value: 'Optimal',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50'
    }
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.bgColor} p-3 rounded-lg`}>
                <Icon className={`h-6 w-6 ${stat.color}`} />
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default StatsOverview