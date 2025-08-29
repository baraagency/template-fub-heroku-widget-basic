type Context = {
  account: {
    domain: string
    id: number
    owner: {
      name: string
      email: string
    }
  }
  person: {
    id: number
  }
}

export default Context
