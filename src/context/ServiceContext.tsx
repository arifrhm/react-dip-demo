import React, { createContext, useContext } from 'react'
import { ITodoService } from '../services/ITodoService'

const ServiceContext = createContext<ITodoService | null>(null)

export const ServiceProvider: React.FC<{ service: ITodoService; children: React.ReactNode }> = ({ service, children }) => {
  return <ServiceContext.Provider value={service}>{children}</ServiceContext.Provider>
}

// Hook helper to make it easy for components to use the service
export function useTodoService(): ITodoService {
  const svc = useContext(ServiceContext)
  if (!svc) throw new Error('useTodoService must be used within a ServiceProvider')
  return svc
}
