import { useState, useEffect } from 'react'
import fubApi, { FUBUser } from '../services/fubApi'

export default function useAgents(personId?: number) {
  const [agents, setAgents] = useState<FUBUser[]>([])
  const [selectedAgent, setSelectedAgent] = useState<FUBUser | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchAgents()
  }, [personId])

  const fetchAgents = async () => {
    setLoading(true)
    setError(null)
    
    try {
      // Get agents and default agent based on personId
      const [agentsList, defaultAgent] = await Promise.all([
        fubApi.fetchAgents(),
        fubApi.getDefaultAgent(personId)
      ])
      
      setAgents(agentsList)
      
      // Set the default agent (either assigned user or first agent)
      if (defaultAgent) {
        setSelectedAgent(defaultAgent)
        console.log('Default agent set:', {
          personId,
          agentId: defaultAgent.id,
          agentName: `${defaultAgent.firstName} ${defaultAgent.lastName}`
        })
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
