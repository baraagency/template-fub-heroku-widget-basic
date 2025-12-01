import { StringParam, useQueryParam } from 'use-query-params'
import { useEffect, useState } from 'react'
import Context from '../models/Context'

// Test context for local development - customize as needed
const testContext: Context = {
  account: {
    id: 12345,
    domain: 'your-account',
    owner: {
      name: 'Test User',
      email: 'test@example.com',
    },
  },
  person: {
    id: 1,
  },
}

/**
 * Hook to parse and verify FUB context from URL query parameters.
 * 
 * When embedded in FollowUpBoss, the app receives a base64-encoded
 * context parameter containing account and person information.
 * 
 * In development mode, returns test context for easier testing.
 */
export default function useFUBVerification() {
  const [context] = useQueryParam('context', StringParam)

  const [contextObj, setContextObj] = useState<Context | undefined>(
    process.env.NODE_ENV === 'development' ? testContext : undefined
  )

  useEffect(() => {
    if (context) {
      try {
        const decodedContext = JSON.parse(atob(context))
        setContextObj(decodedContext)
      } catch (error) {
        console.error('Failed to decode FUB context:', error)
      }
    }
  }, [context])

  return contextObj
}
