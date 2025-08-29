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
  private apiKey: string
  private baseUrl = 'https://api.followupboss.com/v1'

  constructor() {
    this.apiKey = process.env.REACT_APP_FUB_API_KEY || ''
  }

  private getAuthHeaders(): HeadersInit {
    if (!this.apiKey) {
      throw new Error('FUB API key not configured')
    }

    // Basic Authentication as per FUB docs
    const credentials = btoa(`${this.apiKey}:`)
    return {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/json',
    }
  }

  async fetchUsers(limit: number = 100, next?: string): Promise<FUBResponse<FUBUser>> {
    if (!this.apiKey) {
      throw new Error('FUB API key not configured')
    }

    let url = `${this.baseUrl}/users?limit=${limit}`
    if (next) {
      url += `&next=${encodeURIComponent(next)}`
    }

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers: this.getAuthHeaders(),
      })

      if (!response.ok) {
        throw new Error(`FUB API error: ${response.status} ${response.statusText}`)
      }

      const data: FUBResponse<FUBUser> = await response.json()
      return data
    } catch (error) {
      console.error('Error fetching FUB users:', error)
      throw error
    }
  }

  async fetchAllUsers(): Promise<FUBUser[]> {
    const allUsers: FUBUser[] = []
    let next: string | undefined
    let hasMore = true

    try {
      while (hasMore) {
        const response = await this.fetchUsers(100, next)
        
        if (response.users) {
          allUsers.push(...response.users)
        }

        // Check if there are more pages
        hasMore = !!response._metadata.next
        next = response._metadata.next
      }

      return allUsers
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

      return agents
    } catch (error) {
      console.error('Error fetching FUB agents:', error)
      throw error
    }
  }
}

export default new FUBApiService()
