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
      // Fetch all users ONCE
      const agentsList = await fubApi.fetchAgents()
      setAgents(agentsList)
      
      // Initialize as null - will only set if we find an assigned agent
      let defaultAgent: FUBUser | null = null
      
      // If we have a personId, try to get their assigned user
      if (personId && agentsList.length > 0) {
        try {
          const person = await fubApi.fetchPerson(personId)
          
          // Check if person is in a pond - if so, user must select agent manually
          if (person?.assignedPondId != null) {
            console.log('Person is in a pond - user must select agent manually:', {
              personId,
              assignedPondId: person.assignedPondId
            })
            // Leave defaultAgent as null - user must select
          } else if (person?.assignedUserId) {
            const assignedAgent = agentsList.find(a => a.id === person.assignedUserId)
            if (assignedAgent) {
              defaultAgent = assignedAgent
              console.log('Found assigned agent:', { 
                personId, 
                assignedUserId: person.assignedUserId,
                agentName: `${assignedAgent.firstName} ${assignedAgent.lastName}`
              })
            } else {
              console.log('Assigned user not found in agents list:', {
                personId,
                assignedUserId: person.assignedUserId
              })
            }
          } else {
            console.log('Person has no assigned user:', { personId })
          }
        } catch (personError) {
          console.error('Error fetching person:', personError)
          // Leave defaultAgent as null
        }
      }
      
      // Set the selected agent (will be null if no assigned agent found)
      setSelectedAgent(defaultAgent)
      console.log('Selected agent set:', defaultAgent ? 
        `${defaultAgent.firstName} ${defaultAgent.lastName}` : 
        'None (user must select)'
      )
      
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
