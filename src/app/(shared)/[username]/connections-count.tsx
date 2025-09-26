const ConnectionsCount = ({ count }: { count: number }) => {
  if (count === 0) {
    return <span>No connections yet</span>
  }

  return (
    <span>
      {count} {count === 1 ? 'connection' : 'connections'}
    </span>
  )
}

export { ConnectionsCount }
