import React from 'react'
import { Thermometer, Droplets, Play, Pause, Settings } from 'lucide-react'

const DeviceGrid = ({ devices, onUpdateStatus }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-700 border-green-200'
      case 'maintenance':
        return 'bg-orange-100 text-orange-700 border-orange-200'
      case 'idle':
        return 'bg-gray-100 text-gray-700 border-gray-200'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const handleStatusChange = (deviceId, currentStatus) => {
    const newStatus = currentStatus === 'active' ? 'idle' : 'active'
    onUpdateStatus(deviceId, newStatus)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {devices.map((device) => (
        <div key={device.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">{device.name}</h3>
              <p className="text-sm text-gray-500">{device.id} • {device.location}</p>
            </div>
            <span className={`px-3 py-1 text-sm font-medium rounded-full border ${getStatusColor(device.status)}`}>
              {device.status}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center space-x-2">
              <Thermometer className="h-4 w-4 text-red-500" />
              <span className="text-sm text-gray-600">{device.temperature.toFixed(1)}°C</span>
            </div>
            <div className="flex items-center space-x-2">
              <Droplets className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-gray-600">{device.humidity.toFixed(0)}%</span>
            </div>
          </div>

          <div className="mb-4">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600">Samples Processed</span>
              <span className="font-medium">{device.samplesProcessed}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Last Maintenance</span>
              <span className="text-gray-900">{device.lastMaintenance}</span>
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => handleStatusChange(device.id, device.status)}
              disabled={device.status === 'maintenance'}
              className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium transition-colors ${
                device.status === 'active'
                  ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                  : device.status === 'maintenance'
                  ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  : 'bg-green-100 text-green-700 hover:bg-green-200'
              }`}
            >
              {device.status === 'active' ? (
                <>
                  <Pause className="h-4 w-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Start
                </>
              )}
            </button>
            <button className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              <Settings className="h-4 w-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default DeviceGrid