import { useState, useEffect } from 'react'
import fubApi, { FUBUser } from '../services/fubApi'

export default function useAgents() {
  const [agents, setAgents] = useState<FUBUser[]>([])
  const [selectedAgent, setSelectedAgent] = useState<FUBUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAgents()
  }, [])

  const fetchAgents = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const agentsList = await fubApi.fetchAgents()
      setAgents(agentsList)
      
      // Auto-select first agent if available
      if (agentsList.length > 0 && !selectedAgent) {
        setSelectedAgent(agentsList[0])
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch agents'
      setError(errorMessage)
      console.error('Error fetching agents:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleAgentChange = (agentId: number) => {
    const agent = agents.find(a => a.id === agentId)
    setSelectedAgent(agent || null)
  }

  const refreshAgents = () => {
    fetchAgents()
  }

  return {
    agents,
    selectedAgent,
    loading,
    error,
    handleAgentChange,
    refreshAgents,
  }
}
