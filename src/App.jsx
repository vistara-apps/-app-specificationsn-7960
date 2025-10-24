import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import DeviceGrid from './components/DeviceGrid'
import PatientPanel from './components/PatientPanel'
import StatsOverview from './components/StatsOverview'

function App() {
  const [devices, setDevices] = useState([
    {
      id: 'DEV001',
      name: 'Analyzer Pro X1',
      status: 'active',
      location: 'Lab A-1',
      lastMaintenance: '2024-01-15',
      samplesProcessed: 245,
      temperature: 22.5,
      humidity: 45
    },
    {
      id: 'DEV002',
      name: 'Centrifuge Ultra',
      status: 'maintenance',
      location: 'Lab A-2',
      lastMaintenance: '2024-01-10',
      samplesProcessed: 180,
      temperature: 23.1,
      humidity: 42
    },
    {
      id: 'DEV003',
      name: 'Sequencer Beta',
      status: 'active',
      location: 'Lab B-1',
      lastMaintenance: '2024-01-12',
      samplesProcessed: 320,
      temperature: 21.8,
      humidity: 48
    },
    {
      id: 'DEV004',
      name: 'PCR Station',
      status: 'idle',
      location: 'Lab B-2',
      lastMaintenance: '2024-01-14',
      samplesProcessed: 156,
      temperature: 22.9,
      humidity: 44
    }
  ])

  const [patients, setPatients] = useState([
    {
      id: 'P001',
      name: 'John Smith',
      age: 45,
      status: 'processing',
      sampleId: 'S2024001',
      priority: 'high',
      testType: 'Complete Blood Count',
      assignedDevice: 'DEV001'
    },
    {
      id: 'P002',
      name: 'Maria Garcia',
      age: 32,
      status: 'completed',
      sampleId: 'S2024002',
      priority: 'normal',
      testType: 'Lipid Panel',
      assignedDevice: 'DEV003'
    },
    {
      id: 'P003',
      name: 'Robert Johnson',
      age: 58,
      status: 'queued',
      sampleId: 'S2024003',
      priority: 'urgent',
      testType: 'Cardiac Enzymes',
      assignedDevice: 'DEV001'
    }
  ])

  const [selectedTab, setSelectedTab] = useState('overview')

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setDevices(prev => prev.map(device => ({
        ...device,
        temperature: device.temperature + (Math.random() - 0.5) * 0.1,
        humidity: device.humidity + (Math.random() - 0.5) * 0.5,
        samplesProcessed: device.status === 'active' ? device.samplesProcessed + Math.floor(Math.random() * 2) : device.samplesProcessed
      })))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const updateDeviceStatus = (deviceId, newStatus) => {
    setDevices(prev => prev.map(device => 
      device.id === deviceId ? { ...device, status: newStatus } : device
    ))
  }

  const updatePatientStatus = (patientId, newStatus) => {
    setPatients(prev => prev.map(patient => 
      patient.id === patientId ? { ...patient, status: newStatus } : patient
    ))
  }

  const activeDevices = devices.filter(d => d.status === 'active').length
  const totalSamples = devices.reduce((sum, d) => sum + d.samplesProcessed, 0)
  const pendingTests = patients.filter(p => p.status !== 'completed').length

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-6 space-y-6">
        <StatsOverview 
          activeDevices={activeDevices}
          totalDevices={devices.length}
          totalSamples={totalSamples}
          pendingTests={pendingTests}
        />

        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <h2 className="text-xl font-semibold text-gray-900">Device Management</h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => setSelectedTab('overview')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        selectedTab === 'overview' 
                          ? 'bg-medical-500 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Overview
                    </button>
                    <button 
                      onClick={() => setSelectedTab('devices')}
                      className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                        selectedTab === 'devices' 
                          ? 'bg-medical-500 text-white' 
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      Devices
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                {selectedTab === 'devices' && (
                  <DeviceGrid 
                    devices={devices} 
                    onUpdateStatus={updateDeviceStatus}
                  />
                )}
                {selectedTab === 'overview' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {devices.map(device => (
                      <div key={device.id} className="p-4 border border-gray-200 rounded-lg">
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-medium text-gray-900">{device.name}</h3>
                          <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                            device.status === 'active' ? 'bg-green-100 text-green-700' :
                            device.status === 'maintenance' ? 'bg-orange-100 text-orange-700' :
                            'bg-gray-100 text-gray-700'
                          }`}>
                            {device.status}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>Location: {device.location}</p>
                          <p>Samples: {device.samplesProcessed}</p>
                          <p>Temp: {device.temperature.toFixed(1)}°C</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-80">
            <PatientPanel 
              patients={patients}
              onUpdateStatus={updatePatientStatus}
            />
          </div>
        </div>
      </main>
    </div>
  )
}

export default App