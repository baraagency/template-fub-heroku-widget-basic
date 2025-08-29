// FUB API Service for fetching agents/users
export interface FUBUser {
  id: number
  firstName: string
  lastName: string
  email: string
  role: string
  teamLeaderOf?: number[]
}

export interface FUBResponse<T> {
  _metadata: {
    collection: string
    offset: number
    limit: number
    total: number
    next?: string
    nextLink?: string
  }
  users?: T[]
  people?: T[]
}

class FUBApiService {
  private baseUrl = 'https://api.followupboss.com/v1'

  private getApiKey(): string {
    // Access React environment variables
    const apiKey = process.env.REACT_APP_FUB_API_KEY
    console.log('FUB API Key check:', {
      hasKey: !!apiKey,
      keyLength: apiKey ? apiKey.length : 0,
      keyPreview: apiKey ? `${apiKey.substring(0, 4)}...` : 'none'
    })
    
    if (!apiKey) {
      throw new Error('FUB API key not configured')
    }
    
    return apiKey
  }

  private getAuthHeaders(): HeadersInit {
    const apiKey = this.getApiKey()
    
    // Basic Authentication as per FUB docs
    // Format: API_KEY: (empty password)
    const credentials = btoa(`${apiKey}:`)
    console.log('FUB Auth headers:', {
      hasApiKey: !!apiKey,
      credentialsLength: credentials.length,
      authHeader: `Basic ${credentials.substring(0, 10)}...`
    })
    
    return {
      'Content-Type': 'application/json',
      'Authorization': `Basic ${credentials}`,
    }
  }

  async fetchAllUsers(): Promise<FUBUser[]> {
    const people: FUBUser[] = []
    let nextToken: string | null = null

    try {
      while (true) {
        // Build URL with nextToken if present
        const url: string = `${this.baseUrl}/users?limit=100` + 
                   (nextToken ? `&next=${encodeURIComponent(nextToken)}` : "")

        console.log('FUB API Request:', { url, hasNextToken: !!nextToken })

        // Call the API directly
        const response = await fetch(url, {
          method: "GET",
          headers: this.getAuthHeaders(),
        })

        if (!response.ok) {
          throw new Error(`API error: ${response.status}`);
        }

        const data = await response.json()
        people.push(...data.users)

        console.log('FUB API Response:', { 
          usersInBatch: data.users?.length || 0,
          totalUsersSoFar: people.length,
          hasNext: !!data._metadata?.next
        })

        // Stop if there's no more paging token
        if (!data._metadata?.next) {
          break;
        }
        nextToken = data._metadata.next
      }

      console.log('FUB Total Users Fetched:', people.length)
      return people
    } catch (error) {
      console.error('Error fetching all FUB users:', error)
      throw error
    }
  }

  async fetchAgents(): Promise<FUBUser[]> {
    try {
      const allUsers = await this.fetchAllUsers()
      
      // Filter for agents (users with role 'Agent' or team leaders)
      const agents = allUsers.filter(user => 
        user.role === 'Agent' || 
        (user.teamLeaderOf && user.teamLeaderOf.length > 0)
      )

      console.log('FUB Agents Found:', {
        totalUsers: allUsers.length,
        agents: agents.length,
        agentRoles: agents.map(a => ({ id: a.id, role: a.role, isTeamLeader: !!(a.teamLeaderOf && a.teamLeaderOf.length > 0) }))
      })

      return agents
    } catch (error) {
      console.error('Error fetching FUB agents:', error)
      throw error
    }
  }
}

export default new FUBApiService()
