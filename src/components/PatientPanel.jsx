import React from 'react'
import { User, AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const PatientPanel = ({ patients, onUpdateStatus }) => {
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'urgent':
        return 'text-red-600 bg-red-50'
      case 'high':
        return 'text-orange-600 bg-orange-50'
      case 'normal':
        return 'text-green-600 bg-green-50'
      default:
        return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'processing':
        return <Clock className="h-4 w-4 text-blue-500" />
      case 'queued':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />
      default:
        return <Clock className="h-4 w-4 text-gray-500" />
    }
  }

  const handleStatusUpdate = (patientId, currentStatus) => {
    let newStatus
    switch (currentStatus) {
      case 'queued':
        newStatus = 'processing'
        break
      case 'processing':
        newStatus = 'completed'
        break
      default:
        return
    }
    onUpdateStatus(patientId, newStatus)
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900">Patient Queue</h2>
        <p className="text-sm text-gray-600 mt-1">{patients.length} patients in queue</p>
      </div>
      
      <div className="p-6">
        <div className="space-y-4">
          {patients.map((patient) => (
            <div key={patient.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-medical-100 rounded-full flex items-center justify-center">
                    <User className="h-5 w-5 text-medical-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{patient.name}</h3>
                    <p className="text-sm text-gray-500">Age: {patient.age} • {patient.sampleId}</p>
                  </div>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(patient.priority)}`}>
                  {patient.priority}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-sm font-medium text-gray-900">{patient.testType}</p>
                <p className="text-xs text-gray-500">Device: {patient.assignedDevice}</p>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  {getStatusIcon(patient.status)}
                  <span className="text-sm text-gray-600 capitalize">{patient.status}</span>
                </div>
                
                {patient.status !== 'completed' && (
                  <button
                    onClick={() => handleStatusUpdate(patient.id, patient.status)}
                    className="px-3 py-1 bg-medical-500 text-white text-xs font-medium rounded-md hover:bg-medical-600 transition-colors"
                  >
                    {patient.status === 'queued' ? 'Start' : 'Complete'}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 py-2 border-2 border-dashed border-gray-300 text-gray-500 rounded-lg hover:border-medical-300 hover:text-medical-600 transition-colors">
          + Add New Patient
        </button>
      </div>
    </div>
  )
}

export default PatientPanel